const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const { analyzeDocuments } = require('../ai/documentAnalyzer');
const { checkEligibility } = require('./eligibility');
const { generateDocuments } = require('../documents/generator');
const { sendPackageEmail } = require('../email/sender');

const router = express.Router();
const dataFile = path.join(__dirname, '..', 'data', 'clients.json');

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const id = req.clientId || uuidv4();
    req.clientId = id;
    const dir = path.join(__dirname, '..', 'uploads', id, 'source');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename(req, file, cb) {
    cb(null, file.originalname.replace(/\s+/g, '_').toLowerCase());
  }
});

const upload = multer({ storage });

function readClients() {
  if (!fs.existsSync(dataFile)) return [];
  return JSON.parse(fs.readFileSync(dataFile, 'utf8'));
}

function writeClients(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

router.get('/', (req, res) => {
  res.json(readClients());
});

router.post('/submit', upload.fields([{ name: 'credit_report', maxCount: 1 }, { name: 'loan_documents', maxCount: 1 }]), async (req, res) => {
  try {
    const client = {
      id: req.clientId || uuidv4(),
      fullName: req.body.fullName,
      iin: req.body.iin,
      email: req.body.email,
      phone: req.body.phone
    };

    const files = [
      ...(req.files.credit_report || []),
      ...(req.files.loan_documents || [])
    ];

    if (files.length < 2) {
      return res.status(400).json({ error: 'Оба PDF-документа обязательны.' });
    }

    const analysis = await analyzeDocuments(client, files);
    const eligibility = checkEligibility(analysis);
    const documents = await generateDocuments(client.id, { client, analysis, eligibility });

    let emailStatus = 'sent';
    try {
      await sendPackageEmail({ to: client.email, fullName: client.fullName, documents });
    } catch (error) {
      emailStatus = `failed: ${error.message}`;
    }

    const status = eligibility.eligible ? 'Готово к подаче' : 'Требуется консультация';

    const record = {
      ...client,
      analysis,
      eligibility,
      documents,
      status,
      emailStatus,
      createdAt: new Date().toISOString()
    };

    const clients = readClients();
    clients.unshift(record);
    writeClients(clients);

    res.json(record);
  } catch (error) {
    res.status(500).json({ error: error.message || 'Ошибка обработки заявки' });
  }
});

module.exports = router;
