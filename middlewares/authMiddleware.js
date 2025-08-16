import jwt from "jsonwebtoken";
const JWT_SECRET = process.env.JWT_SECRET || "secret_key";

export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token; // cookie se token le
    if (!token) return res.status(401).json({ message: "No token, unauthorized" });

    const decoded = jwt.verify(token, JWT_SECRET);
    req.TutionAdminUser = decoded; // req.user me id store ho jayegi
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
