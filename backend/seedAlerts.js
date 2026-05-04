const alerts = [
  {
    title: "Severe Cyclone Warning",
    message: "A severe cyclonic storm is expected to hit the coastal and inland areas within 12 hours. High possibility of crop damage.",
    riskLevel: "Critical",
    category: "Weather",
    language: "English",
    recommendedActions: ["Harvest mature crops immediately", "Secure livestock safely", "Clear all drainage channels"]
  },
  {
    title: "Fall Armyworm Outbreak",
    message: "High infestation of Fall Armyworm detected in neighboring maize clusters. Act quickly to prevent spread.",
    riskLevel: "High",
    category: "Pest",
    language: "English",
    recommendedActions: ["Spray advised bio-pesticides", "Inspect inner leaf whorls daily", "Set up pheromone traps"]
  },
  {
    title: "Unseasonal Rainfall Expected",
    message: "Moderate unseasonal rainfall is expected over the next 48 hours. Protect freshly sown fields.",
    riskLevel: "Medium",
    category: "Weather",
    language: "English",
    recommendedActions: ["Avoid fertilizer or pesticide spraying today", "Postpone regular irrigation"]
  },
  {
    title: "Optimal Sowing Conditions",
    message: "Soil moisture and air temperature are currently at perfect levels for planting Rabi pulse crops.",
    riskLevel: "Low",
    category: "Crop Advisory",
    language: "English",
    recommendedActions: ["Proceed with planned sowing activities", "Treat seeds before planting"]
  }
];

const seedDB = async () => {
  console.log("Seeding Database with Alerts...");
  for (const alert of alerts) {
    try {
      const response = await fetch('http://localhost:5000/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alert)
      });
      if (response.ok) {
        console.log(`Success: Added "${alert.title}"`);
      } else {
        console.error(`Failed to add "${alert.title}"`);
      }
    } catch (err) {
      console.error("Error connecting to backend:", err.message);
    }
  }
  console.log("Done.");
};

seedDB();
