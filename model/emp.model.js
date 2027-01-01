import mongoose from "mongoose";
import { trim } from "zod";

const empSchema = mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  empID: {
    type: String,
    unique: true,
    require: true,
  },
  email: {
    type: String,
    unique: true,
    require: true,
  },
  designation: {
    type: String,
    require: true,
    enum: ["HR", "Employee", "Manager", "CEO"],
    default: "Employee",
  },
  salary: {
    type: Number,
    require: true,
  },
  phoneNumber: {
    type: String,
    require: true,
    unique: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
});

const empModel = mongoose.model("employee", empSchema);

export default empModel;
