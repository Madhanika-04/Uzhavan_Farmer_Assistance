const Farmer = require('../models/Farmer');

// @desc    Register a new farmer
// @route   POST /api/farmers/register
const registerFarmer = async (req, res) => {
  try {
    const { name, phoneNumber, village, cropType, preferredLanguage, alertModes, district, state } = req.body;

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phoneNumber) || phoneNumber === '0000000000') {
      return res.status(400).json({ message: 'Invalid phone number. Must be exactly 10 digits and start with 6-9.' });
    }

    const farmerExists = await Farmer.findOne({ phoneNumber });
    if (farmerExists) {
      return res.status(400).json({ message: 'Farmer with this phone number already exists' });
    }

    const farmer = await Farmer.create({
      name,
      phoneNumber,
      village,
      cropType,
      preferredLanguage,
      alertModes,
      district,
      state
    });

    res.status(201).json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get farmer profile
// @route   GET /api/farmers/:id
const getFarmerProfile = async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }
    res.json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update farmer profile
// @route   PUT /api/farmers/:id
const updateFarmerProfile = async (req, res) => {
  try {
    const { phoneNumber } = req.body;

    if (phoneNumber) {
      const phoneRegex = /^[6-9]\d{9}$/;
      if (!phoneRegex.test(phoneNumber) || phoneNumber === '0000000000') {
        return res.status(400).json({ message: 'Invalid phone number. Must be exactly 10 digits and start with 6-9.' });
      }
    }

    const farmer = await Farmer.findById(req.params.id);
    if (!farmer) {
      return res.status(404).json({ message: 'Farmer not found' });
    }

    const updatedFarmer = await Farmer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedFarmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerFarmer,
  getFarmerProfile,
  updateFarmerProfile
};
