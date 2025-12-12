// src/utils/token.util.js
import jwt from 'jsonwebtoken';

const accessSecret = process.env.ACCESS_TOKEN_SECRET || 'accessSecret';
const refreshSecret = process.env.REFRESH_TOKEN_SECRET || 'refreshSecret';

export const generateAccessToken = (payload) => {
  return jwt.sign(payload, accessSecret, { expiresIn: '15m' });
};

export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, refreshSecret, { expiresIn: '7d' });
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, refreshSecret);
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, accessSecret);
};
