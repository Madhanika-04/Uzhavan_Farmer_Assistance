const express = require('express');
const router = express.Router();
const { registerFarmer, getFarmerProfile, updateFarmerProfile } = require('../controllers/farmerController');

router.post('/register', registerFarmer);
router.route('/:id').get(getFarmerProfile).put(updateFarmerProfile);

module.exports = router;
