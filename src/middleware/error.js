class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const notFoundHandler = (req, res, next) => {
  next(new ApiError(404, 'Resource not found'));
};

const errorHandler = (err, req, res, next) => {
  const statusCode = err.status || 500;
  const message = err.message || 'Internal server error';
  const responseBody = { message };

  if (err.details) {
    responseBody.details = err.details;
  }

  res.status(statusCode).json(responseBody);
};

module.exports = {
  ApiError,
  notFoundHandler,
  errorHandler
};
