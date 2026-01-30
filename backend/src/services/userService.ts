import User, { IUser } from '../models/User';

export const findByEmail = async (email: string) => {
  return User.findOne({ email });
};

export const createUser = async (data: Partial<IUser>) => {
  const user = new User(data);
  return user.save();
};

export const findById = async (id: string) => {
  return User.findById(id);
};

export default { findByEmail, createUser, findById };
