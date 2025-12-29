import express, { Application, Request, Response } from "express";
import { toNodeHandler } from "better-auth/node";
import { postRouter } from "./modules/post/post.router";
import { auth } from "./lib/auth";
import cors from "cors";
const app: Application = express();
app.use(
  cors({
    origin: process.env.APP_URL || "http://localhost:5000",
    credentials: true,
  })
);
app.use(express.json());
app.use("/api/auth", toNodeHandler(auth));
app.use("/posts", postRouter);
app.get("/", (req: Request, res: Response) => {
  res.send("Hello World");
});
export default app;
