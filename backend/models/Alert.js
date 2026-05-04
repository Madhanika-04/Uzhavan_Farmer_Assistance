const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    required: true
  },
  category: {
    type: String, // e.g., 'Weather', 'Pest', 'Crop Advisory'
    required: true
  },
  language: {
    type: String,
    default: 'Tamil'
  },
  recommendedActions: {
    type: [String],
    default: []
  },
  audioUrl: {
    type: String // Optional URL for voice-based alerts
  }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

module.exports = mongoose.model('Alert', alertSchema);
