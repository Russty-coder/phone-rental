import jwt from "jsonwebtoken";

const SECRET = "super_secret_key";

export const createToken = (user) =>
  jwt.sign(user, SECRET, { expiresIn: "1d" });

export const verify = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token.split(" ")[1], SECRET);
    next();
  } catch {
    res.sendStatus(403);
  }
};