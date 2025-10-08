const mongoose = require('mongoose');

const tableSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true,
  },
  extractedData: {
    type: mongoose.Schema.Types.Mixed, // Allows flexible array/object structures
    required: true,
  },
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const ExtractedTable = mongoose.model('ExtractedTable', tableSchema);

module.exports = ExtractedTable;