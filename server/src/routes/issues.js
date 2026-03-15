const express = require('express');
const router = express.Router();
const { searchIssues } = require('../services/github');
const cache = require('../utils/cache');
const { SUPPORTED_LANGUAGES, SUPPORTED_TYPES } = require('../config/labels');

router.get('/filters', (req, res) => {
  res.json({
    languages: SUPPORTED_LANGUAGES,
    types: SUPPORTED_TYPES,
  });
});

router.get('/issues', async (req, res) => {
  const { language, type, page = '1' } = req.query;

  if (!language && !type) {
    return res.status(400).json({ error: 'Informe ao menos uma linguagem ou tipo de issue.' });
  }

  const cacheKey = `${language || ''}-${type || ''}-${page}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    return res.json({ ...cached, fromCache: true });
  }

  try {
    const results = await searchIssues({ language, type, page: parseInt(page, 10) });
    cache.set(cacheKey, results);
    res.json(results);
  } catch (err) {
    console.error('[GitHub API error]', err.message);
    res.status(502).json({ error: err.message || 'Erro ao buscar issues no GitHub.' });
  }
});

module.exports = router;
