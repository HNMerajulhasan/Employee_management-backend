// routes/employees.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const controller = require('../controllers/employeeController');

// multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(process.cwd(), 'uploads'));
  },
  filename: function (req, file, cb) {
    const safeName = Date.now() + '-' + file.originalname.replace(/\s+/g, '_');
    cb(null, safeName);
  }
});
const upload = multer({ storage });

// Routes:
// create (with files)
router.post('/', upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'document', maxCount: 1 }]), controller.createEmployee);

// get all with optional filters: ?employee_id=&department=&district=&search=
router.get('/', controller.getEmployees);

// PDF endpoint (must be before :id route)
router.get('/:id/pdf', controller.downloadEmployeePdf);

// get one
router.get('/:id', controller.getEmployeeById);

// update (optional files)
router.put('/:id', upload.fields([{ name: 'photo', maxCount: 1 }, { name: 'document', maxCount: 1 }]), controller.updateEmployee);

// delete
router.delete('/:id', controller.deleteEmployee);

module.exports = router;
