import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  dateOfJoining: { type: Date, required: true },
  address: { type: String, required: true },
  aadharNumber: { type: String, required: true, unique: true }
});

export default mongoose.model("Staff", staffSchema);
