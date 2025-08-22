import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(cors());
app.use('/public', express.static(path.join(__dirname, 'public')));

// memory storage so we don't write files to disk
const upload = multer({ storage: multer.memoryStorage() });

// home page (serves the form)
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// API: receive file and respond with metadata
// IMPORTANT: input name MUST be "upfile"
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const { originalname, mimetype, size } = req.file;
  return res.json({
    name: originalname,
    type: mimetype,
    size: size
  });
});

app.listen(PORT, () => {
  console.log(`🚀 File Metadata Microservice running on http://localhost:${PORT}`);
});
