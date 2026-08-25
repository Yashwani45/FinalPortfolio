import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

export const protect = async (req, res, next) => {
  try {

    let token = null;

    // Cookie Token
    if (req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    // Bearer Token
    if (
      !token &&
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access Denied. Login Required.",
      });
    }

    const secret = process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET || "supersecretaccesskey123!";
    const decoded = jwt.verify(token, secret);

    const admin = await Admin.findById(decoded.id).select("-password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Admin not found",
      });
    }

    req.admin = admin;

    next();

  } catch (error) {

    return res.status(401).json({
      success: false,
      message: "Invalid or Expired Token",
    });

  }
};

export const adminOnly = (req, res, next) => {

  if (!req.admin) {
    return res.status(403).json({
      success: false,
      message: "Unauthorized",
    });
  }

  next();

};