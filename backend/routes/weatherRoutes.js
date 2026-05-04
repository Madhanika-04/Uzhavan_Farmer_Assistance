const express = require('express');
const router = express.Router();
const { getSampleWeather } = require('../controllers/weatherController');

router.get('/sample', getSampleWeather);

module.exports = router;
