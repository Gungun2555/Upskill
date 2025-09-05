import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import enrolmentRoutes from "./routes/enrolments.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/upskill";

mongoose
  .connect(MONGODB_URI, { dbName: "upskill" })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

app.get("/", (req, res) => res.send("UpSkill API is running"));
app.use("/api/enrolments", enrolmentRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
