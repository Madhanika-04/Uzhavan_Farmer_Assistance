const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true,
    unique: true
  },
  village: {
    type: String,
    required: true
  },
  cropType: {
    type: [String],
    default: []
  },
  preferredLanguage: {
    type: String,
    default: 'Tamil'
  },
  alertModes: {
    type: [String], // e.g., ['sms', 'call', 'app']
    default: ['app']
  },
  district: {
    type: String,
    required: true
  },
  state: {
    type: String,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Farmer', farmerSchema);
