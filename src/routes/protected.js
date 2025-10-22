const express = require('express');
const prisma = require('../utils/prisma');
const { authenticate, authorizeRoles } = require('../middleware/auth');
const { ApiError } = require('../middleware/error');
const { serializeUser } = require('../utils/user');

const router = express.Router();

router.get('/me', authenticate, async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });

    if (!user) {
      throw new ApiError(404, 'User not found');
    }

    res.json({ user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
});

router.get('/admin', authenticate, authorizeRoles('ADMIN'), async (req, res, next) => {
  try {
    const totalUsers = await prisma.user.count();
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });

    res.json({
      message: 'Admin access granted',
      stats: {
        totalUsers,
        adminCount
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get('/client', authenticate, authorizeRoles('CLIENT', 'ADMIN'), (req, res) => {
  res.json({ message: 'Client access granted' });
});

module.exports = router;
