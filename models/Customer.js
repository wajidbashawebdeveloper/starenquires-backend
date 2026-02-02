import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  modeType: { type: String },
  numDays: { type: Number },
  socialMedia: { type: String },

  staffAssigned: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Staff",
    default: null
  },

  subAdminAssigned: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "SubAdmin",
    required: true
  },

  adminAssigned: { type: String },

  callAssignedDate: { type: Date },
  callAssignedTime: { type: String },

  // 🔥 ADD THESE FIELDS (THIS IS THE KEY)
  pax: { type: Number, default: null },
  referralPerson: { type: String, default: "" },
  status: {
    type: String,
    enum: ["interested", "not-interested", ""],
    default: ""
  },
  travelMonth: { type: String, default: "" },
  batch: { type: String, default: "" },
  followUp: { type: String, default: "" }

}, { timestamps: true });

export default mongoose.model("Customer", customerSchema);
