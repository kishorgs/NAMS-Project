const express = require('express');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const DATA_DIR = path.join(__dirname, 'data');
const EXCEL_PATH = path.join(DATA_DIR, 'users.xlsx');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

app.post('/api/users', async (req, res) => {
  try {
    const { name, mobile, pincode, address, role } = req.body;

    if (!name || !mobile || !role) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const workbook = new ExcelJS.Workbook();
    let worksheet;

    // Check if file exists
    if (fs.existsSync(EXCEL_PATH)) {
      // Read the existing file
      await workbook.xlsx.readFile(EXCEL_PATH);
      
      // Get the first worksheet (or by name 'Users')
      worksheet = workbook.getWorksheet('Users') || workbook.getWorksheet(1);
            
      if (!worksheet) {
        // If no worksheet exists, create one
        worksheet = workbook.addWorksheet('Users');
        worksheet.columns = [
          { header: 'Name', key: 'name', width: 30 },
          { header: 'Mobile', key: 'mobile', width: 15 },
          { header: 'Pincode', key: 'pincode', width: 10 },
          { header: 'Address', key: 'address', width: 50 },
          { header: 'Role', key: 'role', width: 20 },
          { header: 'Submitted At', key: 'submittedAt', width: 25 },
        ];
      }
    } else {
      // If file does not exist, create worksheet and headers
      worksheet = workbook.addWorksheet('Users');
      worksheet.columns = [
        { header: 'Name', key: 'name', width: 30 },
        { header: 'Mobile', key: 'mobile', width: 15 },
        { header: 'Pincode', key: 'pincode', width: 10 },
        { header: 'Address', key: 'address', width: 50 },
        { header: 'Role', key: 'role', width: 20 },
        { header: 'Submitted At', key: 'submittedAt', width: 25 },
      ];
    }

    // Add the new row using array format (more reliable for appending)
    const newRow = worksheet.addRow([
      name,
      mobile,
      pincode || '',
      address || '',
      role,
      new Date().toISOString()
    ]);


    // Save the workbook back to the file
    await workbook.xlsx.writeFile(EXCEL_PATH);
    

    // Verify the file was written by reading it back
    const verifyWorkbook = new ExcelJS.Workbook();
    await verifyWorkbook.xlsx.readFile(EXCEL_PATH);
    const verifySheet = verifyWorkbook.getWorksheet('Users') || verifyWorkbook.getWorksheet(1);

    return res.json({ 
      message: 'User saved successfully',
      rowCount: verifySheet.rowCount 
    });
  } catch (err) {
    console.error('Error saving user:', err);
    return res.status(500).json({ message: 'Failed to save user', error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
