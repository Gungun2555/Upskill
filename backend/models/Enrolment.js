import mongoose from "mongoose";

const enrolmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    course: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Enrolment", enrolmentSchema);
