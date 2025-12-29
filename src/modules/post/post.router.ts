import express, { NextFunction, Request, Response, Router } from "express";
import { postController } from "./post.controller";
import { auth as betterAuth } from "../../lib/auth";
import auth, { UserRole } from "../../middlwares/auth";

const router = express.Router();

router.post(
  "/",
  auth(UserRole.ADMIN, UserRole.USER),
  postController.createPost
);
export const postRouter: Router = router;
