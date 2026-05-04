const express = require('express');
const router = express.Router();
const { getSampleAdvisory } = require('../controllers/advisoryController');

router.get('/sample', getSampleAdvisory);

module.exports = router;
