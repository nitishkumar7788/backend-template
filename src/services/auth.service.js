import { User } from '../core/models/index.js';
import bcrypt from 'bcrypt';
import {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} from '../core/utils/index.js';

export const findUser = async (filter = {}) => {
  return await User.findOne(filter).exec();
};

export const registerUser = async ({ body }) => {
  const hashedPassword = await bcrypt.hash(body.password, 10);
  const user = new User({ ...body, password: hashedPassword });
  const newUser = (await user.save()).toJSON();
  const accessToken = generateAccessToken(newUser);
  const refreshToken = generateRefreshToken(newUser);
  return { token: { accessToken, refreshToken }, user: newUser };
};

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new Error('Invalid email or password');
  }
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);
  return { token: { accessToken, refreshToken }, user };
};

export const getRefreshToken = async (token) => {
  const payload = verifyRefreshToken(token);
  return generateAccessToken({ id: payload.id, role: payload.role });
};
