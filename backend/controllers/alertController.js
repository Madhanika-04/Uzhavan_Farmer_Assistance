const Alert = require('../models/Alert');

// @desc    Get all active alerts
// @route   GET /api/alerts
const getAlerts = async (req, res) => {
  try {
    // You could also accept query params like ?district=Madurai
    const alerts = await Alert.find().sort({ createdAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new alert
// @route   POST /api/alerts
const createAlert = async (req, res) => {
  try {
    const { title, message, riskLevel, category, language, recommendedActions, audioUrl } = req.body;

    const alert = await Alert.create({
      title,
      message,
      riskLevel,
      category,
      language,
      recommendedActions,
      audioUrl
    });

    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAlerts,
  createAlert
};
