const Generation = require('../models/Generation');

const getHistory = async (req, res) => {
  try {
    const generations = await Generation.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(generations);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error: error.message });
  }
};

module.exports = { getHistory };
