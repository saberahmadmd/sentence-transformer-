require('dotenv').config();
const express = require('express');
const cors = require('cors');

const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || '*';

const app = express();
app.use(express.json());
app.use(cors({ origin: FRONTEND_URL }));

app.get('/', (req, res) => res.json("Server is Running"));

app.post('/api/transform', (req, res) => {
  let { sentence } = req.body;
  sentence = sentence ? sentence.trim() : '';

  if (!sentence) {
    return res.status(400).json({ error: "Please enter a sentence" });
  }

  const words = sentence.split(' ').filter(w => w !== '');
  const wordCount = words.length;
  const uniqueWords = [...new Set(words.map(w => w.toLowerCase()))];
  const reversedSentence = words.reverse().join(' ');

  return res.json({
    word_count: wordCount,
    unique_words: uniqueWords,
    reversed_sentence: reversedSentence
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
