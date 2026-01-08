const express = require('express');
const app = express();
const cors = require('cors');

// Enable CORS so fCC can test your API
app.use(cors({ optionsSuccessStatus: 200 }));

// Root endpoint for the landing page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// The Header Parser Logic
app.get('/api/whoami', (req, res) => {
  // 1. IP Address: req.ip is the standard, 
  // but behind proxies (like fCC or Render), we check headers first.
  const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // 2. Language: Extract from the 'accept-language' header
  const language = req.headers['accept-language'];

  // 3. Software: Extract from the 'user-agent' header
  const software = req.headers['user-agent'];

  // Return the JSON response
  res.json({
    ipaddress: ipaddress,
    language: language,
    software: software
  });
});

// Listen for requests
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});