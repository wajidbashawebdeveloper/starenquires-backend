// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  role: { type: String, enum: ["admin", "subadmin", "staff"], required: true }
});

export default mongoose.model("User", userSchema);
