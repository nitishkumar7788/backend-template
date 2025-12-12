import mongoose from 'mongoose';
import httpStatus from 'http-status';
import { ApiError } from '../utils/apiError.util.js';

export const errorConverter = (err, req, res, next) => {
  console.log(err);

  let error = err;
  if (!(error instanceof ApiError)) {
    const statusCode =
      error.statusCode || error instanceof mongoose.Error
        ? httpStatus.BAD_REQUEST
        : httpStatus.INTERNAL_SERVER_ERROR;
    const message = error.message || httpStatus[statusCode];
    error = new ApiError(statusCode, message, false, err.stack);
  }
  next(error);
};
export const errorHandler = (err, req, res, next) => {
  console.log(err);

  let { statusCode, message } = err;
  if (process.env.NODE_ENV === 'production' && !err.isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR];
  }

  res.locals.errorMessage = err.message;

  const response = {
    statusCode,
    message,
    ...(process.env.NODE_ENV === 'dev' && { stack: err.stack }),
  };

  if (process.env.NODE_ENV === 'dev') {
    console.log(err);
  }

  res.status(statusCode).send(response);
};
