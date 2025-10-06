import express, { response } from "express";
import mongoose from "mongoose";
import cors from "cors";
import subAdminRoutes from "./routes/subAdminRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import staffRoutes from "./routes/staffRoutes.js"; // you already have this
import adminRoutes from "./routes/adminRoutes.js"; // you already have this
import authRoutes from "./routes/authRoutes.js";

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb+srv://dbone:dbone@starumrah.ddzxlyg.mongodb.net/StarEnquires")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.get('/',(request,response)=>{
    response.send('welcome to the backend code')
})

app.use("/api/auth", authRoutes);
app.use("/api/subadmin", subAdminRoutes);
app.use("/api/customer", customerRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/admin", adminRoutes);

app.listen(10000, () => console.log("Server running on port 10000"));
