const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const clientsRouter = require('./api/clients');

const app = express();
const port = process.env.BACKEND_PORT || 4000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'SAMO backend' });
});

app.use('/api/clients', clientsRouter);

app.listen(port, () => {
  console.log(`SAMO backend running on http://localhost:${port}`);
});
