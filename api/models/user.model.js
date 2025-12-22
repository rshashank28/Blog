import mongoose from "mongoose";
import bcrypt from "bcryptjs";
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
      min: 8,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  // Hash password before saving (pseudo-code, implement actual hashing)
  if (this.isModified("password")) {
    await bcrypt.hash(this.password, 10);
  }
});
export const User = mongoose.model("User", userSchema);
