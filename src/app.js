const express = require('express');
const authRoutes = require('./routes/auth');
const protectedRoutes = require('./routes/protected');
const { notFoundHandler, errorHandler } = require('./middleware/error');

const app = express();

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/protected', protectedRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
