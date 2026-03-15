require('dotenv').config();
const express = require('express');
const cors = require('cors');
const issuesRouter = require('./routes/issues');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', issuesRouter);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  if (!process.env.GITHUB_TOKEN) {
    console.warn('Warning: GITHUB_TOKEN not set. Rate limit will be lower (10 req/min).');
  }
});
