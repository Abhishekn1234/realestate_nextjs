import {
  createUser,
  findUserByEmail,
} from "./auth.repository";

import {
  comparePassword,
  hashPassword,
} from "../../utils/bcrypt";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/jwt";

import { ApiError } from "../../utils/ApiError";

export const registerUser = async (
  body: any
) => {
  const existingUser = await findUserByEmail(
    body.email
  );

  if (existingUser) {
    throw new ApiError(
      400,
      "User already exists"
    );
  }

  const hashedPassword = await hashPassword(
    body.password
  );

  const user = await createUser({
    ...body,
    password: hashedPassword,
  });

  return user;
};

export const loginUser = async (
  email: string,
  password: string
) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new ApiError(
      401,
      "Invalid credentials"
    );
  }

  const isMatch = await comparePassword(
    password,
    user.password
  );

  if (!isMatch) {
    throw new ApiError(
      401,
      "Invalid credentials"
    );
  }

  const payload = {
    id: user.id,
    userId: user.id,
    email: user.email,
  };

  const accessToken =
    generateAccessToken(payload);

  const refreshToken =
    generateRefreshToken(payload);

  return {
    user,
    accessToken,
    refreshToken,
  };
};