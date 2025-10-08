const express = require('express');
const router = express.Router();
const {
  uploadAndExtract,
  getAllExtractedData,
  getExtractedDataById,
} = require('../controllers/"tableController"');
const upload = require('../middleware/uploadMiddleware');

// POST /api/upload -> Uploads PDF and triggers extraction
router.post('/upload', upload.single('pdfFile'), uploadAndExtract);

// GET /api/data -> Retrieves all data records
router.get('/data', getAllExtractedData);

// GET /api/data/:id -> Retrieves a single record
router.get('/data/:id', getExtractedDataById);

module.exports = router;