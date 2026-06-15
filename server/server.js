const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = /xlsx|csv|pdf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only xlsx, csv, and pdf files are allowed'));
    }
  }
});

// Import service modules
const fileProcessor = require('./services/fileProcessor');
const dataAnalyzer = require('./services/dataAnalyzer');

// Routes
app.post('/api/upload', upload.single('file'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const fileName = req.file.originalname;

    console.log(`Processing file: ${fileName}`);

    // Process file based on type
    const processedData = await fileProcessor.processFile(filePath, fileName);

    // Analyze data
    const analysis = dataAnalyzer.analyzeData(processedData);

    // Clean up uploaded file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      data: analysis
    });
  } catch (error) {
    console.error('File processing error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

app.post('/api/analyze', express.json(), (req, res) => {
  try {
    const formData = req.body;
    console.log('Analyzing form data:', formData);

    // Analyze manual input data
    const analysis = dataAnalyzer.analyzeFormData(formData);

    res.json({
      success: true,
      data: analysis
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
