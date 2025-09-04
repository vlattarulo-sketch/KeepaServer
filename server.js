// server.js - Keepa Proxy Server
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

// Replace with your Keepa API key
const KEEPA_API_KEY = '9el17pus8i4llqkb7d30h4ef0k87rqpshepjqe3osu0ps3qf6ivegnvnf3ujnon3';

app.get('/keepa/:asin', async (req, res) => {
  const asin = req.params.asin;
  const domain = 1; // 1 = Amazon US

  const url = `https://api.keepa.com/product?key=${KEEPA_API_KEY}&domain=${domain}&asin=${asin}&history=1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.error) {
      return res.status(400).json({ error: data.error });
    }

    const product = data.products[0];

    // Prepare chart-friendly data
    const chartData = {
      asin: product.asin,
      title: product.title,
      amazonNew: product.csv[0] || [],
      amazonUsed: product.csv[1] || [],
      thirdPartyFBA: product.csv[3] || [],
      thirdPartyFBM: product.csv[4] || [],
      buyBox: product.csv[5] || [],
      salesRank: product.csv[8] || [],
      categoryRanks: product.categoryTrails || [],
      timeSeries: product.timeSeries || []
    };

    res.json(chartData);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error fetching Keepa data' });
  }
});

app.listen(PORT, () => {
  console.log(`Keepa proxy server running at http://localhost:${PORT}`);
});
