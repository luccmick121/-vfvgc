const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateEmail = (email) => emailPattern.test(String(email).trim().toLowerCase());

const validatePassword = (password) => typeof password === 'string' && password.trim().length >= 8;

module.exports = {
  validateEmail,
  validatePassword
};
