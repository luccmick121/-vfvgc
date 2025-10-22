const { verifyAccessToken } = require('../utils/jwt');
const { ApiError } = require('./error');

const authenticate = (req, res, next) => {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    return next(new ApiError(401, 'Authentication token missing'));
  }

  const token = authorizationHeader.split(' ')[1];

  try {
    const payload = verifyAccessToken(token);

    req.user = {
      id: typeof payload.sub === 'string' ? Number(payload.sub) : payload.sub,
      email: payload.email,
      role: payload.role
    };

    return next();
  } catch (error) {
    return next(new ApiError(401, 'Invalid or expired authentication token'));
  }
};

const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user) {
    return next(new ApiError(401, 'Unauthenticated'));
  }

  const allowedRoles = roles.map((role) => role.toUpperCase());
  const userRole = String(req.user.role || '').toUpperCase();

  if (!allowedRoles.includes(userRole)) {
    return next(new ApiError(403, 'Insufficient permissions'));
  }

  return next();
};

module.exports = {
  authenticate,
  authorizeRoles
};
