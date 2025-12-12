import { ApiError } from '../utils/apiError.util';

export const validate = (schemas) => (req, res, next) => {
  try {
    console.log('schemasschemasschemasschemas', schemas);

    if (schemas.body) {
      req.body = schemas.body.parse(req.body);
    }
    if (schemas.query) {
      req.query = schemas.query.parse(req.query);
    }
    if (schemas.params) {
      req.params = schemas.params.parse(req.params);
    }
    next();
  } catch (err) {
    next(new ApiError(400, 'validation error'));
  }
};
