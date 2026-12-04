import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const indexHtmlPath = path.join(__dirname, 'index.html');
const academyHtmlPath = path.join(__dirname, 'academy.html');

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(indexHtmlPath);
});

app.get(['/academy', '/academy.html'], (_req, res) => {
  res.sendFile(academyHtmlPath);
});

app.use((req, res) => {
  if (path.extname(req.path)) {
    return res.status(404).send('Not found');
  }
  res.sendFile(indexHtmlPath);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SecuPath server running at http://0.0.0.0:${PORT}`);
});
