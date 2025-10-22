const jwt = require('jsonwebtoken');
const config = require('./config');

const generateAccessToken = (payload) =>
  jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

const generateRefreshToken = (payload) =>
  jwt.sign(payload, config.refreshTokenSecret, {
    expiresIn: config.refreshTokenExpiresIn
  });

const verifyAccessToken = (token) => jwt.verify(token, config.jwtSecret);

const verifyRefreshToken = (token) => jwt.verify(token, config.refreshTokenSecret);

const decodeToken = (token) => jwt.decode(token);

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  decodeToken
};
