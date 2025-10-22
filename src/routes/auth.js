const express = require('express');
const bcrypt = require('bcryptjs');
const prisma = require('../utils/prisma');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  decodeToken
} = require('../utils/jwt');
const { ApiError } = require('../middleware/error');
const { validateEmail, validatePassword } = require('../utils/validation');
const { serializeUser } = require('../utils/user');

const router = express.Router();

const SALT_ROUNDS = 10;

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();

const getTokenExpirationDate = (token) => {
  const decoded = decodeToken(token);

  if (decoded && decoded.exp) {
    return new Date(decoded.exp * 1000);
  }

  return new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
};

const buildTokenPayload = (user) => ({
  sub: user.id,
  email: user.email,
  role: user.role
});

const issueSessionTokens = async (user) => {
  await prisma.refreshToken.deleteMany({ where: { userId: user.id } });

  const payload = buildTokenPayload(user);
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  const expiresAt = getTokenExpirationDate(refreshToken);

  await prisma.refreshToken.create({
    data: {
      token: refreshToken,
      expiresAt,
      userId: user.id
    }
  });

  return { accessToken, refreshToken };
};

router.post('/register', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !validateEmail(email)) {
      throw new ApiError(400, 'A valid email address is required');
    }

    if (!password || !validatePassword(password)) {
      throw new ApiError(400, 'Password must be at least 8 characters long');
    }

    const normalizedEmail = normalizeEmail(email);

    const existingUser = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (existingUser) {
      throw new ApiError(409, 'An account with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await prisma.user.create({
      data: {
        email: normalizedEmail,
        password: hashedPassword,
        role: 'CLIENT'
      }
    });

    const tokens = await issueSessionTokens(user);

    res.status(201).json({
      user: serializeUser(user),
      tokens
    });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError(400, 'Email and password are required');
    }

    const normalizedEmail = normalizeEmail(email);

    if (!validateEmail(normalizedEmail)) {
      throw new ApiError(400, 'A valid email address is required');
    }

    const user = await prisma.user.findUnique({ where: { email: normalizedEmail } });

    if (!user) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new ApiError(401, 'Invalid email or password');
    }

    const tokens = await issueSessionTokens(user);

    res.json({
      user: serializeUser(user),
      tokens
    });
  } catch (error) {
    next(error);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new ApiError(400, 'Refresh token is required');
    }

    let payload;

    try {
      payload = verifyRefreshToken(refreshToken);
    } catch (error) {
      throw new ApiError(401, 'Invalid or expired refresh token');
    }

    const storedToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true }
    });

    if (!storedToken || !storedToken.user) {
      throw new ApiError(401, 'Refresh token is no longer valid');
    }

    if (storedToken.expiresAt < new Date()) {
      await prisma.refreshToken.delete({ where: { id: storedToken.id } });
      throw new ApiError(401, 'Refresh token has expired');
    }

    const tokenUserId = typeof payload.sub === 'string' ? Number(payload.sub) : payload.sub;

    if (storedToken.user.id !== tokenUserId) {
      await prisma.refreshToken.delete({ where: { id: storedToken.id } });
      throw new ApiError(401, 'Refresh token does not match the expected user');
    }

    await prisma.refreshToken.delete({ where: { id: storedToken.id } });

    const tokens = await issueSessionTokens(storedToken.user);

    res.json({
      user: serializeUser(storedToken.user),
      tokens
    });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', async (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new ApiError(400, 'Refresh token is required');
    }

    await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
