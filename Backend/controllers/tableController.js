const ExtractedTable = require('../models/tableModel');
const pdf_table_extractor = require('pdf-table-extractor');
const fs = require('fs');

// Helper function to use async/await with the callback-based library
const extractTables = (filePath) => {
  return new Promise((resolve, reject) => {
    pdf_table_extractor(filePath, 
      (result) => resolve(result.pageTables), 
      (err) => reject(err)
    );
  });
};

// --- Controller Functions ---

// Handles PDF upload, extraction, and saving to DB
const uploadAndExtract = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  const filePath = req.file.path;

  try {
    const tables = await extractTables(filePath);
    
    if (!tables || tables.length === 0) {
      fs.unlinkSync(filePath); // Clean up file
      return res.status(400).json({ message: 'No tables found in PDF.' });
    }
    
    const newTableData = new ExtractedTable({
      fileName: req.file.originalname,
      extractedData: tables,
    });

    const savedData = await newTableData.save();
    res.status(201).json(savedData);

  } catch (error) {
    console.error('Extraction Error:', error);
    res.status(500).json({ message: 'Failed to process the PDF file.' });
  } finally {
    // **Important:** Always delete the temporary file
    fs.unlinkSync(filePath);
  }
};

// Retrieves all records from the DB
const getAllExtractedData = async (req, res) => {
  try {
    const allData = await ExtractedTable.find({}).sort({ uploadedAt: -1 });
    res.status(200).json(allData);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve data.' });
  }
};

// Retrieves a single record by its ID
const getExtractedDataById = async (req, res) => {
  try {
    const data = await ExtractedTable.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Data record not found.' });
    }
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve data.' });
  }
};

module.exports = {
  uploadAndExtract,
  getAllExtractedData,
  getExtractedDataById,
};