const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.static(path.join(__dirname, '..')));

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });
app.use('/downloads', express.static(uploadsDir));

// Penyimpanan status invoice sementara di memori
const invoices = new Map();

// 1. Buat Invoice QRIS (ganti payload simulasi dengan API Midtrans/Xendit saat produksi)
app.post('/api/create-qris', (req, res) => {
  const { amount, packageName } = req.body || {};
  const invoiceId = 'INV-' + Date.now().toString().slice(-6);
  const record = {
    invoiceId,
    amount: Number(amount) || 0,
    packageName: packageName || 'Paket Photobooth',
    status: 'PENDING',
    qrisString: `00020101021226580014ID.SNAPBOOTH.PRO0215${invoiceId}5405${amount || 0}5802ID`,
    createdAt: new Date().toISOString()
  };
  invoices.set(invoiceId, record);
  res.json(record);
});

// 2. Cek Status Pembayaran (di-polling oleh layar kiosk)
app.get('/api/check-status/:invoiceId', (req, res) => {
  const inv = invoices.get(req.params.invoiceId);
  if (!inv) return res.status(404).json({ error: 'Invoice tidak ditemukan' });
  res.json({ invoiceId: inv.invoiceId, status: inv.status });
});

// 3. Webhook Pembayaran (hubungkan ke Webhook URL Midtrans / Xendit)
app.post('/api/webhook', (req, res) => {
  const { invoiceId, transaction_status } = req.body || {};
  const inv = invoices.get(invoiceId);
  if (inv && (transaction_status === 'settlement' || transaction_status === 'capture' || transaction_status === 'PAID')) {
    inv.status = 'PAID';
  }
  res.json({ ok: true });
});

// 4. Upload Hasil Strip PNG untuk Link Download QR
app.post('/api/upload', (req, res) => {
  const { sessionCode, imageBase64 } = req.body || {};
  if (!sessionCode || !imageBase64) {
    return res.status(400).json({ error: 'Data tidak lengkap' });
  }
  const cleanCode = String(sessionCode).replace(/[^a-zA-Z0-9_-]/g, '');
  const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
  const filePath = path.join(uploadsDir, `${cleanCode}.png`);
  fs.writeFileSync(filePath, Buffer.from(base64Data, 'base64'));
  const downloadUrl = `${req.protocol}://${req.get('host')}/downloads/${cleanCode}.png`;
  res.json({ ok: true, downloadUrl });
});

app.listen(PORT, () => {
  console.log(`SnapBooth Pro berjalan di http://localhost:${PORT}`);
});
