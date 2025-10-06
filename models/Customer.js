import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  modeType: { type: String },
  numDays: { type: Number },
  socialMedia: { type: String },
  staffAssigned: { type: mongoose.Schema.Types.ObjectId, ref: "Staff", default: null },
  subAdminAssigned: { type: mongoose.Schema.Types.ObjectId, ref: "SubAdmin", required: true },
  adminAssigned: { type: String }, // optional, could store admin ID or name
  callAssignedDate: { type: Date },
  callAssignedTime: { type: String },
});

export default mongoose.model("Customer", customerSchema);
