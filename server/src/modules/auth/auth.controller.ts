import { Request, Response } from "express";

import {
  loginUser,
  registerUser,
} from "./auth.service";

import { asyncHandler } from "../../utils/asyncHandler";

import { sendResponse } from "../../utils/response";
import jwt from "jsonwebtoken";
import { generateAccessToken } from "../../utils/jwt";

export const register = asyncHandler(
  async (req: Request, res: Response) => {
    const user = await registerUser(req.body);

    sendResponse(
      res,
      201,
      "User registered successfully",
      user
    );
  }
);

export const login = asyncHandler(
  async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const result = await loginUser(
      email,
      password
    );

    console.log("Login successful for user:", result.user.id);
    console.log("AccessToken created:", result.accessToken.substring(0, 20) + "...");

    res.cookie(
      "accessToken",
      result.accessToken,
      {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      }
    );

    res.cookie(
      "refreshToken",
      result.refreshToken,
      {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      }
    );

    sendResponse(
      res,
      200,
      "Login successful",
      {
        ...result.user,
        accessToken: result.accessToken,
      }
    );
  }
);

export const refresh = asyncHandler(
  async (req: Request, res: Response) => {
    try {
      const refreshToken = req.cookies?.refreshToken;

      if (!refreshToken) {
        return res.status(401).json({
          message: "No refresh token provided",
        });
      }

   
      const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET!
      ) as jwt.JwtPayload;

      
      if (!decoded?.id) {
        return res.status(401).json({
          message: "Invalid refresh token payload",
        });
      }

      const accessToken = generateAccessToken({
        id: decoded.id,
        email: decoded.email,
        role: decoded.role,
      });

      return res.status(200).json({
        accessToken,
      });
    } catch (error) {
      console.error("Refresh token error:", error);

      return res.status(401).json({
        message: "Invalid or expired refresh token",
      });
    }
  }
);