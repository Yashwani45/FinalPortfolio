import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const adminSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    role: {
      type: String,
      enum: ["superadmin", "admin"],
      default: "admin",
    },

    avatar: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    refreshToken: {
      type: String,
      default: "",
      select: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    lastLogin: {
      type: Date,
    }
  },
  {
    timestamps: true,
  }
);

// Hash password before save
adminSchema.pre("save", async function (next) {

  if (!this.isModified("password"))
    return next();

  const salt = await bcrypt.genSalt(10);

  this.password = await bcrypt.hash(this.password, salt);

  next();

});

// Compare Password
adminSchema.methods.comparePassword = async function (password) {

  return await bcrypt.compare(password, this.password);

};

export default mongoose.model("Admin", adminSchema);