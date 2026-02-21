import jwt from "jsonwebtoken";
import User from "../models/User.js";
export const auth = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.json({ success: false, message: "Not authorized" });
  }
  try {
    const userId = jwt.verify(token, process.env.JWT);
    const user = await User.findById(userId).select('-password');
    req.user = user
    next()
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
