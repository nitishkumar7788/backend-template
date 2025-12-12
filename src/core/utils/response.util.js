import httpStatus from 'http-status';

export const sendSuccess = ({
  req,
  res,
  message = 'Success',
  data = {},
  status = httpStatus.OK,
}) => {
  console.log(message, data, status);

  return res.status(status).json({
    success: true,
    message: req.t ? req.t(`${message}`) : message,
    data,
  });
};
export const sendCreated = ({
  req,
  res,
  message = 'Success',
  data = {},
  status = httpStatus.CREATED,
}) => {
  return res.status(status).json({
    success: true,
    message: req.t ? req.t(`${message}`) : message,
    data,
  });
};
