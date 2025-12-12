import { loginUser, registerUser, getRefreshToken, findUser } from '../services/index.js';
import { asyncHandler, sendSuccess, badRequest } from '../core/utils/index.js';
import { ApiError } from '../core/utils/apiError.util.js';

export const register = asyncHandler(async (req, res) => {
  const { email } = req.body;
  // console.log(req.body);
  const userExist = await findUser({ email });
  console.log('userExistuserExistuserExist', userExist);

  if (userExist) {
    throw new ApiError(400, 'User already exists');
  }
  const user = await registerUser(req);
  sendSuccess({ req, res, data: user, message: 'User registered successfully', status: 201 });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { token, user } = await loginUser(email, password);
  sendSuccess(req, res, { token, user });
});

export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    badRequest('Refresh token required');
  }
  const accessToken = await getRefreshToken(refreshToken);
  sendSuccess(req, res, { accessToken });
});
