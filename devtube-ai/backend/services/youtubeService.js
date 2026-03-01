const OpenAI = require('openai');

let groqClient = null;

function getClient() {
  if (!groqClient) {
    groqClient = new OpenAI({
      apiKey: process.env.GROQ_API_KEY,
      baseURL: 'https://api.groq.com/openai/v1',
    });
  }
  return groqClient;
}

const callAI = async (prompt) => {
  const client = getClient();
  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.8,
    max_tokens: 2000,
  });
  return response.choices[0].message.content.trim();
};

const generateTitles = async (topic) => {
  const prompt = `Generate 5 catchy, SEO-optimized YouTube video titles for the topic: "${topic}". Return only the titles, one per line, numbered 1-5.`;
  const result = await callAI(prompt);
  return result
    .split('\n')
    .map((t) => t.replace(/^\d+[\.\)]\s*/, '').trim())
    .filter((t) => t.length > 0);
};

const generateDescription = async (topic) => {
  const prompt = `Write a compelling YouTube video description for a video about: "${topic}". Include a brief overview, key points covered, and a call to action. Keep it under 300 words.`;
  return await callAI(prompt);
};

const generateHashtags = async (topic) => {
  const prompt = `Generate 15 relevant YouTube hashtags for a video about: "${topic}". Return only the hashtags, one per line, each starting with #.`;
  const result = await callAI(prompt);
  return result
    .split('\n')
    .map((h) => h.trim())
    .filter((h) => h.startsWith('#'));
};

const generateThumbnailText = async (topic) => {
  const prompt = `Generate 4 short, attention-grabbing thumbnail text options for a YouTube video about: "${topic}". Each should be 2-5 words max. Return one per line, numbered 1-4.`;
  const result = await callAI(prompt);
  return result
    .split('\n')
    .map((t) => t.replace(/^\d+[\.\)]\s*/, '').trim())
    .filter((t) => t.length > 0);
};

const generateScript = async (topic) => {
  const prompt = `Write a complete YouTube video script for the topic: "${topic}". Include:
- Hook/Intro (first 30 seconds)
- Main content with clear sections
- Call to action
- Outro
Keep it engaging, conversational, and around 800-1000 words.`;
  return await callAI(prompt);
};

const generateFullPackage = async (topic) => {
  const titles = await generateTitles(topic);
  const description = await generateDescription(topic);
  const hashtags = await generateHashtags(topic);
  const thumbnailTexts = await generateThumbnailText(topic);
  const script = await generateScript(topic);

  return { titles, description, hashtags, thumbnailTexts, script };
};

module.exports = {
  generateTitles,
  generateDescription,
  generateHashtags,
  generateThumbnailText,
  generateScript,
  generateFullPackage,
};
