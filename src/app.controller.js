import express from "express";
import { checkDBconnection } from "./db/config/connection.js";
import { userRouter } from "./modules/users/user.controller.js";

import { AppError } from "./errors/appErrors.js";
import { ipLimiter } from "./common/middleware/rateLimiter.js";
const app = express();

export const bootstrap = () => {
  app.use(ipLimiter);
  app.use(express.json());
  checkDBconnection();

  app.set("trust proxy", 1);
  app.get("/", (req, res) => {
    res.status(200).json({ message: "welcome to app" });
  });

  app.use("/users", userRouter);

  app.use((req, res) => {
    res.status(404).json({ message: "page not found" });
  });

  app.use((err, req, res, next) => {
    if (err instanceof AppError) {
      return res
        .status(err.status)
        .json({ name: err.code, message: err.message, statusCode: err.status });
    }
    res.status(500).json({ name: err.name, message: err.message, err });
  });

  app.listen(process.env.PORT, () => {
    console.log("app is running");
  });
};
