import { User } from '../core/models/index.js';

export const createUser = async (data) => {
  return await User.create(data);
};

export const getAllUsers = async () => {
  return await User.find({});
};
