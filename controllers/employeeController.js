// // controllers/employeeController.js
// const path = require('path');
// const fs = require('fs');
// const Employee = require('../models/Employee');
// const PDFDocument = require('pdfkit');



// const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
// const fs = require("fs");
// const path = require("path");
// const Employee = require("../models/Employee");

// const uploadsRoot = path.join(process.cwd(), 'uploads');

// const safeUnlink = (filePath) => {
//   try {
//     if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
//   } catch (err) {
//     console.warn('Could not delete file', filePath, err.message);
//   }
// };

// // exports.createEmployee = async (req, res) => {
// //   try {
// //     // files: req.files.photo[0], req.files.document[0]
// //     const { employee_id, name, department, district, description } = req.body;
// //     let skills = [];
// //     if (req.body.skills) {
// //       // expect skills as JSON string or already parsed
// //       if (typeof req.body.skills === 'string') {
// //         skills = JSON.parse(req.body.skills);
// //       } else {
// //         skills = req.body.skills;
// //       }
// //     }

// //     const photo = req.files && req.files.photo ? req.files.photo[0].path : '';
// //     const document = req.files && req.files.document ? req.files.document[0].path : '';

// //     const employee = new Employee({
// //       employee_id, name, department, district, description, skills, photo, document
// //     });

// //     await employee.save();
// //     return res.status(201).json({ success: true, data: employee });
// //   } catch (err) {
// //     console.error(err);
// //     if (err.code === 11000) {
// //       return res.status(400).json({ success: false, message: 'employee_id must be unique' });
// //     }
// //     return res.status(500).json({ success: false, message: err.message });
// //   }
// // };

// exports.createEmployee = async (req, res) => {
//   try {
//     const { employee_id, name, department, district, description } = req.body;
//     let skills = [];

//     if (req.body.skills) {
//       if (typeof req.body.skills === "string") {
//         skills = JSON.parse(req.body.skills);
//       } else {
//         skills = req.body.skills;
//       }
//     }

//     // শুধু filename save করবো
//     const photo = req.files && req.files.photo ? req.files.photo[0].filename : "";
//     const document = req.files && req.files.document ? req.files.document[0].filename : "";

//     const employee = new Employee({
//       employee_id,
//       name,
//       department,
//       district,
//       description,
//       skills,
//       photo,
//       document,
//     });

//     await employee.save();
//     return res.status(201).json({ success: true, data: employee });
//   } catch (err) {
//     console.error(err);
//     if (err.code === 11000) {
//       return res.status(400).json({ success: false, message: "employee_id must be unique" });
//     }
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };


// exports.getEmployees = async (req, res) => {
//   try {
//     const { employee_id, department, district, search } = req.query;
//     const filter = {};
//     if (employee_id) filter.employee_id = employee_id;
//     if (department) filter.department = department;
//     if (district) filter.district = district;
//     if (search) {
//       const re = new RegExp(search, 'i');
//       filter.$or = [{ name: re }, { employee_id: re }, { department: re }, { district: re }];
//     }

//     const employees = await Employee.find(filter).sort({ createdAt: -1 });
//     return res.json({ success: true, count: employees.length, data: employees });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

// exports.getEmployeeById = async (req, res) => {
//   try {
//     const emp = await Employee.findById(req.params.id);
//     if (!emp) return res.status(404).json({ success: false, message: 'Employee not found' });
//     return res.json({ success: true, data: emp });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };

// // exports.updateEmployee = async (req, res) => {
// //   try {
// //     const emp = await Employee.findById(req.params.id);
// //     if (!emp) return res.status(404).json({ success: false, message: 'Employee not found' });

// //     const { employee_id, name, department, district, description } = req.body;
// //     let skills = emp.skills;
// //     if (req.body.skills) {
// //       skills = typeof req.body.skills === 'string' ? JSON.parse(req.body.skills) : req.body.skills;
// //     }

// //     // If new files uploaded -> delete old ones
// //     if (req.files && req.files.photo) {
// //       safeUnlink(path.join(process.cwd(), emp.photo || ''));
// //       emp.photo = req.files.photo[0].path;
// //     }
// //     if (req.files && req.files.document) {
// //       safeUnlink(path.join(process.cwd(), emp.document || ''));
// //       emp.document = req.files.document[0].path;
// //     }

// //     // update simple fields
// //     if (employee_id) emp.employee_id = employee_id;
// //     if (name) emp.name = name;
// //     if (department) emp.department = department;
// //     if (district) emp.district = district;
// //     if (description) emp.description = description;
// //     emp.skills = skills;

// //     await emp.save();
// //     return res.json({ success: true, data: emp });
// //   } catch (err) {
// //     console.error(err);
// //     if (err.code === 11000) {
// //       return res.status(400).json({ success: false, message: 'employee_id must be unique' });
// //     }
// //     return res.status(500).json({ success: false, message: err.message });
// //   }
// // };

// exports.updateEmployee = async (req, res) => {
//   try {
//     const emp = await Employee.findById(req.params.id);
//     if (!emp) {
//       return res.status(404).json({ success: false, message: "Employee not found" });
//     }

//     const { employee_id, name, department, district, description } = req.body;

//     // duplicate employee_id check
//     if (employee_id && employee_id !== emp.employee_id) {
//       const exists = await Employee.findOne({ employee_id });
//       if (exists) {
//         return res
//           .status(400)
//           .json({ success: false, message: "employee_id must be unique" });
//       }
//       emp.employee_id = employee_id;
//     }

//     // skills update
//     let skills = emp.skills;
//     if (req.body.skills) {
//       skills =
//         typeof req.body.skills === "string"
//           ? JSON.parse(req.body.skills)
//           : req.body.skills;
//     }
//     emp.skills = skills;

//     // file update
//     if (req.files && req.files.photo) {
//       safeUnlink(path.join(process.cwd(), emp.photo || ""));
//       emp.photo = req.files.photo[0].path;
//     }
//     if (req.files && req.files.document) {
//       safeUnlink(path.join(process.cwd(), emp.document || ""));
//       emp.document = req.files.document[0].path;
//     }

//     // simple fields update
//     if (name) emp.name = name;
//     if (department) emp.department = department;
//     if (district) emp.district = district;
//     if (description) emp.description = description;

//     await emp.save();
//     return res.json({ success: true, data: emp });
//   } catch (err) {
//     console.error(err);
//     return res
//       .status(500)
//       .json({ success: false, message: err.message || "Server error" });
//   }
// };



// exports.deleteEmployee = async (req, res) => {
//   try {
//     const emp = await Employee.findById(req.params.id);
//     if (!emp) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Employee not found" });
//     }

//     // delete files
//     safeUnlink(path.join(process.cwd(), emp.photo || ""));
//     safeUnlink(path.join(process.cwd(), emp.document || ""));

//     await emp.deleteOne(); // ✅ remove এর পরিবর্তে deleteOne ব্যবহার করা হলো
//     return res.json({ success: true, message: "Employee deleted" });
//   } catch (err) {
//     console.error(err);
//     return res
//       .status(500)
//       .json({ success: false, message: err.message || "Server error" });
//   }
// };


// exports.downloadEmployeePdf = async (req, res) => {
//   try {
//     const emp = await Employee.findById(req.params.id);
//     if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });

//     const pdfDoc = await PDFDocument.create();
//     const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
//     const { height } = page.getSize();
//     const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

//     // Header
//     page.drawText("Employee Details", {
//       x: 50,
//       y: height - 50,
//       size: 20,
//       font,
//       color: rgb(0, 0, 0),
//     });

//     // Photo
//     if (emp.photo && fs.existsSync(path.resolve(emp.photo))) {
//       const imageBytes = fs.readFileSync(path.resolve(emp.photo));
//       let image;
//       if (emp.photo.toLowerCase().endsWith(".png")) {
//         image = await pdfDoc.embedPng(imageBytes);
//       } else {
//         image = await pdfDoc.embedJpg(imageBytes);
//       }
//       page.drawImage(image, {
//         x: 450,
//         y: height - 140,
//         width: 90,
//         height: 90,
//       });
//     }

//     // Text info
//     let y = height - 160;
//     const lineHeight = 20;
//     const drawLine = (text) => {
//       page.drawText(text, { x: 50, y, size: 12, font });
//       y -= lineHeight;
//     };

//     drawLine(`Employee ID: ${emp.employee_id || ""}`);
//     drawLine(`Name: ${emp.name || ""}`);
//     drawLine(`Department: ${emp.department || ""}`);
//     drawLine(`District: ${emp.district || ""}`);
//     y -= lineHeight;

//     page.drawText("Skills:", { x: 50, y, size: 14, font });
//     y -= lineHeight;
//     if (emp.skills && emp.skills.length) {
//       emp.skills.forEach((s, idx) => {
//         drawLine(`${idx + 1}. ${s.name} — ${s.description || ""}`);
//       });
//     } else {
//       drawLine("No skills provided");
//     }

//     y -= lineHeight;
//     page.drawText("Description:", { x: 50, y, size: 14, font });
//     y -= lineHeight;
//     page.drawText(emp.description || "", { x: 50, y, size: 12, font });

//     // যদি uploaded PDF থাকে তবে append করবো
//     if (emp.document && fs.existsSync(path.resolve(emp.document))) {
//       const existingPdfBytes = fs.readFileSync(path.resolve(emp.document));
//       const uploadedPdf = await PDFDocument.load(existingPdfBytes);
//       const copiedPages = await pdfDoc.copyPages(uploadedPdf, uploadedPdf.getPageIndices());
//       copiedPages.forEach((p) => pdfDoc.addPage(p));
//     }

//     // Send response
//     const fileName = `${emp.employee_id || emp._id}.pdf`;
//     const pdfBytes = await pdfDoc.save();
//     res.setHeader("Content-Type", "application/pdf");
//     res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);
//     res.send(Buffer.from(pdfBytes));
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };



const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");
const fs = require("fs");
const path = require("path");
const Employee = require("../models/Employee");

const uploadsRoot = path.join(process.cwd(), "uploads");

const safeUnlink = (filePath) => {
  try {
    if (filePath && fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch (err) {
    console.warn("Could not delete file", filePath, err.message);
  }
};

// ✅ CREATE
exports.createEmployee = async (req, res) => {
  try {
    const { employee_id, name, department, district, description } = req.body;
    let skills = [];

    if (req.body.skills) {
      if (typeof req.body.skills === "string") {
        skills = JSON.parse(req.body.skills);
      } else {
        skills = req.body.skills;
      }
    }

    const photo = req.files && req.files.photo ? req.files.photo[0].filename : "";
    const document = req.files && req.files.document ? req.files.document[0].filename : "";

    const employee = new Employee({
      employee_id,
      name,
      department,
      district,
      description,
      skills,
      photo,
      document,
    });

    await employee.save();
    return res.status(201).json({ success: true, data: employee });
  } catch (err) {
    console.error(err);
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "employee_id must be unique" });
    }
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET ALL
exports.getEmployees = async (req, res) => {
  try {
    const { employee_id, department, district, search } = req.query;
    const filter = {};
    if (employee_id) filter.employee_id = employee_id;
    if (department) filter.department = department;
    if (district) filter.district = district;
    if (search) {
      const re = new RegExp(search, "i");
      filter.$or = [{ name: re }, { employee_id: re }, { department: re }, { district: re }];
    }

    const employees = await Employee.find(filter).sort({ createdAt: -1 });
    return res.json({ success: true, count: employees.length, data: employees });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ GET BY ID
exports.getEmployeeById = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });
    return res.json({ success: true, data: emp });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// ✅ UPDATE
exports.updateEmployee = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) {
      return res.status(404).json({ success: false, message: "Employee not found" });
    }

    const { employee_id, name, department, district, description } = req.body;

    if (employee_id && employee_id !== emp.employee_id) {
      const exists = await Employee.findOne({ employee_id });
      if (exists) {
        return res
          .status(400)
          .json({ success: false, message: "employee_id must be unique" });
      }
      emp.employee_id = employee_id;
    }

    let skills = emp.skills;
    if (req.body.skills) {
      skills =
        typeof req.body.skills === "string"
          ? JSON.parse(req.body.skills)
          : req.body.skills;
    }
    emp.skills = skills;

    // photo update
    if (req.files && req.files.photo) {
      safeUnlink(path.join(uploadsRoot, emp.photo || ""));
      emp.photo = req.files.photo[0].filename;
    }

    // document update
    if (req.files && req.files.document) {
      safeUnlink(path.join(uploadsRoot, emp.document || ""));
      emp.document = req.files.document[0].filename;
    }

    if (name) emp.name = name;
    if (department) emp.department = department;
    if (district) emp.district = district;
    if (description) emp.description = description;

    await emp.save();
    return res.json({ success: true, data: emp });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: err.message || "Server error" });
  }
};

// ✅ DELETE
exports.deleteEmployee = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) {
      return res
        .status(404)
        .json({ success: false, message: "Employee not found" });
    }

    safeUnlink(path.join(uploadsRoot, emp.photo || ""));
    safeUnlink(path.join(uploadsRoot, emp.document || ""));

    await emp.deleteOne();
    return res.json({ success: true, message: "Employee deleted" });
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ success: false, message: err.message || "Server error" });
  }
};

// ✅ DOWNLOAD PDF
exports.downloadEmployeePdf = async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ success: false, message: "Employee not found" });

    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4 size
    const { height } = page.getSize();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawText("Employee Details", {
      x: 50,
      y: height - 50,
      size: 20,
      font,
      color: rgb(0, 0, 0),
    });

    // ✅ Photo from uploadsRoot
    if (emp.photo) {
      const photoPath = path.join(uploadsRoot, emp.photo);
      if (fs.existsSync(photoPath)) {
        const imageBytes = fs.readFileSync(photoPath);
        let image;
        if (emp.photo.toLowerCase().endsWith(".png")) {
          image = await pdfDoc.embedPng(imageBytes);
        } else {
          image = await pdfDoc.embedJpg(imageBytes);
        }
        page.drawImage(image, {
          x: 450,
          y: height - 140,
          width: 90,
          height: 90,
        });
      }
    }

    let y = height - 160;
    const lineHeight = 20;
    const drawLine = (text) => {
      page.drawText(text, { x: 50, y, size: 12, font });
      y -= lineHeight;
    };

    drawLine(`Employee ID: ${emp.employee_id || ""}`);
    drawLine(`Name: ${emp.name || ""}`);
    drawLine(`Department: ${emp.department || ""}`);
    drawLine(`District: ${emp.district || ""}`);
    y -= lineHeight;

    page.drawText("Skills:", { x: 50, y, size: 14, font });
    y -= lineHeight;
    if (emp.skills && emp.skills.length) {
      emp.skills.forEach((s, idx) => {
        drawLine(`${idx + 1}. ${s.name} — ${s.description || ""}`);
      });
    } else {
      drawLine("No skills provided");
    }

    y -= lineHeight;
    page.drawText("Description:", { x: 50, y, size: 14, font });
    y -= lineHeight;
    page.drawText(emp.description || "", { x: 50, y, size: 12, font });

    // ✅ Append uploaded document if exists
    if (emp.document) {
      const docPath = path.join(uploadsRoot, emp.document);
      if (fs.existsSync(docPath)) {
        const existingPdfBytes = fs.readFileSync(docPath);
        const uploadedPdf = await PDFDocument.load(existingPdfBytes);
        const copiedPages = await pdfDoc.copyPages(uploadedPdf, uploadedPdf.getPageIndices());
        copiedPages.forEach((p) => pdfDoc.addPage(p));
      }
    }

    const fileName = `${emp.employee_id || emp._id}.pdf`;
    const pdfBytes = await pdfDoc.save();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=${fileName}`);
    res.send(Buffer.from(pdfBytes));
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: err.message });
  }
};




















// Generate PDF for a single employee (photo shown top-right)
// exports.downloadEmployeePdf = async (req, res) => {
//   try {
//     const emp = await Employee.findById(req.params.id);
//     if (!emp) return res.status(404).json({ success: false, message: 'Employee not found' });

//     res.setHeader('Content-Type', 'application/pdf');
//     const fileName = `${emp.employee_id || emp._id}.pdf`;
//     res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);

//     const doc = new PDFDocument({ size: 'A4', margin: 50 });
//     doc.pipe(res);

//     // Header
//     doc.fontSize(20).text('Employee Details', { align: 'left' });

//     // Photo top-right if exists
//     const photoPath = emp.photo ? path.resolve(emp.photo) : null;
//     if (photoPath && fs.existsSync(photoPath)) {
//       try {
//         doc.image(photoPath, 450, 50, { width: 90, height: 90 });
//       } catch (e) {
//         // ignore image errors
//       }
//     }

//     doc.moveDown();
//     doc.fontSize(12);
//     doc.text(`Employee ID: ${emp.employee_id || ''}`);
//     doc.text(`Name: ${emp.name || ''}`);
//     doc.text(`Department: ${emp.department || ''}`);
//     doc.text(`District: ${emp.district || ''}`);
//     doc.moveDown();

//     doc.fontSize(14).text('Skills:');
//     if (emp.skills && emp.skills.length) {
//       emp.skills.forEach((s, idx) => {
//         doc.fontSize(12).text(`${idx + 1}. ${s.name} — ${s.description || ''}`);
//       });
//     } else {
//       doc.fontSize(12).text('No skills provided');
//     }
//     doc.moveDown();

//     doc.fontSize(14).text('Description:');
//     doc.fontSize(12).text(emp.description || '');

//     // Attach original PDF (document) link note (we won't embed the uploaded PDF inside)
//     if (emp.document && fs.existsSync(path.resolve(emp.document))) {
//       doc.moveDown();
//       doc.fontSize(12).text('Original uploaded document is attached on server (not embedded).');
//     }

//     doc.end();
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ success: false, message: err.message });
//   }
// };
