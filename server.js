const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/previews', express.static(path.join(__dirname, 'previews')));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'Beta Medical', watermark: 'MBBS WITH SHIV' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Beta Medical server running on port ${PORT}`);
});
