const mongoose = require('mongoose');

const generationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  topic: {
    type: String,
    required: [true, 'Topic is required'],
    trim: true,
  },
  titles: {
    type: [String],
    default: [],
  },
  description: {
    type: String,
    default: '',
  },
  hashtags: {
    type: [String],
    default: [],
  },
  thumbnailTexts: {
    type: [String],
    default: [],
  },
  script: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Generation', generationSchema);
