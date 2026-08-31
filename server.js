const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

const ORDER_PATH = path.join(__dirname, 'public', 'data', 'order.json');
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

app.use(express.static('public'));
app.use(express.json());

app.post('/api/order/:tab', (req, res) => {
  if (!ADMIN_PASSWORD) {
    return res.status(503).json({ error: 'ADMIN_PASSWORD is not configured on the server' });
  }
  if (req.get('x-admin-password') !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const { tab } = req.params;
  const { order } = req.body;
  if (!Array.isArray(order) || !order.every(f => typeof f === 'string')) {
    return res.status(400).json({ error: 'order must be an array of filenames' });
  }

  const data = JSON.parse(fs.readFileSync(ORDER_PATH, 'utf8'));
  if (!data.images[tab]) {
    return res.status(404).json({ error: `Unknown gallery: ${tab}` });
  }

  const current = new Set(data.images[tab]);
  const next = new Set(order);
  if (current.size !== next.size || ![...current].every(f => next.has(f))) {
    return res.status(400).json({ error: 'order must contain exactly the same photos as the gallery, reordered' });
  }

  data.images[tab] = order;
  fs.writeFileSync(ORDER_PATH, JSON.stringify(data, null, 2) + '\n');
  res.json({ ok: true });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Gallery running on port ${port}`));
