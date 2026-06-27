const path = require('path');
const fs = require('fs');
if (!fs.existsSync(path.join(__dirname, '..', '.runtime-ready'))) {
  console.error('Error: Compute runtime not initialized. Run: node src/init.js');
  process.exit(1);
}
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.get('/api/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));
app.listen(PORT, () => console.log(`Tensor Bench on http://localhost:${PORT}`));
