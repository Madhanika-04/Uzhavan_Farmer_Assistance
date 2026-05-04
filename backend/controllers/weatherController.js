// @desc    Get sample weather data
// @route   GET /api/weather/sample
const getSampleWeather = (req, res) => {
  const sampleData = {
    location: "Madurai",
    temperature: "34°C",
    condition: "Sunny",
    humidity: "60%",
    forecast: "Expected light rain in the evening.",
    date: new Date().toISOString()
  };
  res.json(sampleData);
};

module.exports = {
  getSampleWeather
};
