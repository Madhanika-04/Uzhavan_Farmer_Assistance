// @desc    Get sample advisory data
// @route   GET /api/advisory/sample
const getSampleAdvisory = (req, res) => {
  const sampleData = {
    crop: "Paddy",
    stage: "Tillering",
    advisory: "Apply 25 kg Urea per acre at this stage. Ensure proper water level management.",
    source: "TNAU Agritech Portal",
    date: new Date().toISOString()
  };
  res.json(sampleData);
};

module.exports = {
  getSampleAdvisory
};
