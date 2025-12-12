class ApiError extends Error {
  constructor(statusCode, message, isOperational = true, stack = '') {
    console.log('statusCodestatusCodestatusCodestatusCode', statusCode);

    super(message);
    this.success = false;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    if (process.env.NODE_ENV == 'dev') {
      this.stack = stack ? stack : Error.captureStackTrace(this, this.constructor);
    }
  }
}
export { ApiError };
