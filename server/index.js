require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Check for required env var
if (!process.env.GOOGLE_SHEET_ID) {
  console.error('Missing GOOGLE_SHEET_ID in environment');
  process.exit(1);
}

// 🔐 Load service account key from file
let authClient;
try {
  authClient = new google.auth.GoogleAuth({
    keyFile: path.join(__dirname, 'config', 'service-account.json'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
} catch (err) {
  console.error('Failed to load service account key file:', err.message);
  process.exit(1);
}

// Google Sheets setup
const sheets = google.sheets({ version: 'v4', auth: authClient });
const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_RANGE = 'Users!A:F';

// ✅ Ensure headers exist
async function ensureHeaders() {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range: 'Users!A1:F1',
  });

  const row = res.data.values ? res.data.values[0] : [];
  const expected = ['Name', 'Mobile', 'Pincode', 'Address', 'Role', 'Submitted At'];

  let needWrite = false;
  for (let i = 0; i < expected.length; i++) {
    if (!row[i] || row[i].toString().trim() === '') {
      needWrite = true;
      break;
    }
  }

  if (needWrite) {
    await sheets.spreadsheets.values.update({
      spreadsheetId: SHEET_ID,
      range: 'Users!A1:F1',
      valueInputOption: 'RAW',
      requestBody: {
        values: [expected],
      },
    });
  }
}

// ✅ POST endpoint to save user
app.post('/api/users', async (req, res) => {
  try {
    const { name, mobile, pincode, address, role } = req.body;

    if (!name || !mobile || !role) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    await ensureHeaders();

    const row = [
      name,
      mobile,
      pincode || '',
      address || '',
      role,
      new Date().toISOString(),
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: SHEET_RANGE,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] },
    });

    return res.json({ message: 'User saved to Google Sheet' });
  } catch (err) {
    console.error('Error saving to Google Sheet:', err);
    return res.status(500).json({ message: 'Failed to save user' });
  }
});

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
