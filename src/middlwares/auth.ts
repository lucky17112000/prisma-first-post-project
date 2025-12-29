import { NextFunction, Request, Response } from "express";
import { auth as betterAuth } from "../lib/auth";

export enum UserRole {
  USER = "USER",
  ADMIN = "ADMIN",
}
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        role: string;
        emailVerified: boolean;
      };
    }
  }
}
const auth = (...roles: UserRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // console.log("Auth Middlware");
      // console.log(roles);
      const session = await betterAuth.api.getSession({
        headers: req.headers as any,
      });
      if (!session) {
        return res
          .status(401)
          .json({ success: "false", message: "Unauthorized" });
      }
      if (!session.user.emailVerified) {
        return res
          .status(403)
          .json({ success: "false", message: "Email Verification required" });
      }
      req.user = {
        id: session.user.id,
        email: session.user.email,
        role: session.user.role as string,
        emailVerified: session.user.emailVerified,
      };
      if (roles.length && !roles.includes(req.user.role as UserRole)) {
        return res.status(403).json({ success: "false", message: "Forbidden" });
      }
      // console.log(session);

      next();
    } catch (error) {
      return res
        .status(500)
        .json({
          success: "false",
          message: "Internal Server Error",
          details: error,
        });
    }
  };
};
export default auth;
