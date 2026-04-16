import jwt from "jsonwebtoken";
import { userRepo } from "../../modules/users/user.service.js";
import { AuthError, NotFoundError } from "../../errors/appErrors.js";
import { getToken } from "../utils/getToken.js";

export const authMiddleware = async (req, res, next) => {
  const token = getToken(req);
  if (!token) {
    return next(new AuthError("no token provided"));
  }
  const decoded = jwt.verify(token, process.env.ACCESS_SECRET_KEY);
  const user = await userRepo.findById(decoded.id);
  if (!user) {
    return next(new NotFoundError("user"));
  }

  req.user = user;

  next();
};
