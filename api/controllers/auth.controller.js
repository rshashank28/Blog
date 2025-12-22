import { User } from "../models/user.model.js";
import { generateToken } from "../utils/jwt.js";

export const registerUser = async (req, res) => {
  const { name, email, password, phone } = req.body;
  // Registration logic here

  console.log(req.body)
  if (!name || !email || !password || !phone) {
    return res.status(400).json({ message: "All fields are required" });
  }
  const token = generateToken({ email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  const newUser = new User({ name, email, password, phone });
  await newUser.save();
  res.status(201).json({ message: "User registered successfully", token });
};

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  // Login logic here
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  const user = await User.findOne({ email, password });
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const token = generateToken({ email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  res.status(200).json({ message: "Login successful", token });
};

export const getProfile = async (req, res) => {
    const userEmail = req.user.email;
    const user = await User.findOne({ email: userEmail });
    console.log(user)
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        user
    });
};  
