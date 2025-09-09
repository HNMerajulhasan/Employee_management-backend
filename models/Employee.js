// models/Employee.js
const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' }
}, { _id: false });

const EmployeeSchema = new mongoose.Schema({
  employee_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, default: '' },
  district: { type: String, default: '' },
  photo: { type: String, default: '' },    // path to uploaded photo (uploads/...)
  document: { type: String, default: '' }, // path to uploaded pdf (uploads/...)
  skills: { type: [SkillSchema], default: [] },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Employee', EmployeeSchema);
