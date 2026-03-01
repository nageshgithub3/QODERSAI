const { generateFullPackage } = require('../services/youtubeService');
const Generation = require('../models/Generation');

const generate = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ message: 'Please provide a topic' });
    }

    const result = await generateFullPackage(topic);

    const generation = await Generation.create({
      userId: req.user.id,
      topic,
      titles: result.titles,
      description: result.description,
      hashtags: result.hashtags,
      thumbnailTexts: result.thumbnailTexts,
      script: result.script,
    });

    res.status(201).json(generation);
  } catch (error) {
    console.error('Generation error:', error);
    res.status(500).json({ message: 'Generation failed', error: error.message });
  }
};

module.exports = { generate };
