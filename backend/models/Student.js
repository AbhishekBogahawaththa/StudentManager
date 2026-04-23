const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    // ============================================
    // EDIT HERE — add or change fields as needed!
    // ============================================
    name: { type: String, required: true },
    email: { type: String, required: true },
    course: { type: String, required: true },
    age: { type: Number, required: true },
    isActive: { type: Boolean, default: true },

    // EXAMPLE of adding a new field:
    // phone: { type: String },
    // grade: { type: String, enum: ["A", "B", "C", "D"] },
    // score: { type: Number, min: 0, max: 100 },
    // ============================================
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
module.exports = Student;
