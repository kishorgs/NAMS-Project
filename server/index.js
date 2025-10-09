require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

if (!process.env.GOOGLE_SERVICE_ACCOUNT_KEY || !process.env.GOOGLE_SHEET_ID) {
  console.error('Missing GOOGLE_SERVICE_ACCOUNT_KEY or GOOGLE_SHEET_ID in environment');
  console.error('Set these in a .env file or environment variables before starting the server');
  process.exit(1);
}

let authClient;
try {
  const key = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY);
  authClient = new google.auth.GoogleAuth({
    credentials: key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
} catch (err) {
  console.error('Failed to parse GOOGLE_SERVICE_ACCOUNT_KEY:', err.message);
  process.exit(1);
}

const sheets = google.sheets({ version: 'v4', auth: authClient });
const SHEET_ID = process.env.GOOGLE_SHEET_ID;
const SHEET_RANGE = 'Users!A:F';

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

app.post('/api/users', async (req, res) => {
  try {
    const { name, mobile, pincode, address, role } = req.body;
    if (!name || !mobile || !role) return res.status(400).json({ message: 'Missing required fields' });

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

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
