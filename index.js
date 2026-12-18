const express = require('express');
require('dotenv').config();

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: process.env.VERSION || 'v1' });
});

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`Listening on http://localhost:${PORT}`);
});
