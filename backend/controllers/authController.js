import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const generateToken = (res, adminId, role) => {
  const secret = process.env.JWT_ACCESS_SECRET || process.env.JWT_SECRET || "supersecretaccesskey123!";
  const token = jwt.sign({ id: adminId, role }, secret, {
    expiresIn: process.env.JWT_ACCESS_EXPIRY || "7d",
  });

  res.cookie("accessToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return token;
};

// ======================
// LOGIN
// ======================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and Password are required",
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase(),
    }).select("+password");

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    const isMatch = await admin.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Email or Password",
      });
    }

    admin.lastLogin = new Date();
    await admin.save();

    const token = generateToken(res, admin._id, admin.role);

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token,
      user: {
        id: admin._id,
        name: admin.fullName,
        email: admin.email,
        role: admin.role,
        avatar: admin.avatar,
      },
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================
// LOGOUT
// ======================
export const logout = async (req, res) => {
  res.cookie("accessToken", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  res.status(200).json({
    success: true,
    message: "Logout Successful",
  });
};


// ======================
// GET CURRENT ADMIN
// ======================
export const getMe = async (req, res) => {

  try {

    const admin = await Admin.findById(req.admin.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    res.json({
      success: true,
      user: admin,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};