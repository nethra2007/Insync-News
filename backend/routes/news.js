const express = require('express');
const axios = require('axios');
const router = express.Router();

// Mock categories for the personalized news feed
const CATEGORIES = [
  'all', 'technology', 'sports', 'business', 'health', 'science', 'entertainment', 'general'
];

router.get('/categories', (req, res) => {
  res.json({ categories: CATEGORIES });
});

router.get('/', async (req, res) => {
  try {
    const { category, keyword, page = 1 } = req.query;
    const apiKey = process.env.NEWS_API_KEY;

    let url = 'https://newsapi.org/v2/top-headlines';
    let params = {
      apiKey: apiKey,
      pageSize: 12,
      page: page,
      country: 'us'
    };

    if (keyword) {
      url = 'https://newsapi.org/v2/everything';
      params.q = keyword;
      delete params.country;
    } else if (category && category !== 'all') {
      params.category = category;
    }
    // If category is 'all' or not provided, we don't add params.category, 
    // which results in general top headlines.

    const response = await axios.get(url, { params });
    let articles = response.data.articles || [];

    // Robust Backend Filtering
    const filteredArticles = articles.filter(article => {
      return (
        article.url && 
        article.url.startsWith('https://') && 
        article.title && 
        article.title !== '[Removed]' &&
        article.urlToImage && 
        article.description
      );
    });

    res.json({
      ...response.data,
      articles: filteredArticles
    });
  } catch (error) {
    console.error('Error fetching from NewsAPI:', error.message);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// Image Proxy to bypass tracking prevention and CORS issues
router.get('/proxy-image', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) return res.status(400).send('URL is required');

    const response = await axios({
      method: 'get',
      url: url,
      responseType: 'stream',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    });

    res.set('Content-Type', response.headers['content-type']);
    response.data.pipe(res);
  } catch (error) {
    console.error('Image proxy error:', error.message);
    res.status(500).send('Error loading image');
  }
});

module.exports = router;
