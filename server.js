const express = require('express');
const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

// Usar /tmp no Vercel, diretório local em desenvolvimento
const baseDir = process.env.VERCEL ? '/tmp' : __dirname;
const uploadsDir = path.join(baseDir, 'uploads');
const outputDir = path.join(baseDir, 'output');

[uploadsDir, outputDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Configurar multer para uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ext === '.jfif' || ext === '.jpg' || ext === '.jpeg') {
      cb(null, true);
    } else {
      cb(new Error('Apenas arquivos JFIF, JPG ou JPEG são aceitos'));
    }
  }
});

// Middleware para CSP
app.use((req, res, next) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; img-src 'self' data:; connect-src 'self'"
  );
  next();
});

// Servir arquivos estáticos
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// Rota raiz
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Rota para upload e conversão
app.post('/api/convert', upload.array('images', 50), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'Nenhum arquivo enviado' });
  }

  const results = [];
  let converted = 0;
  let failed = 0;

  try {
    for (const file of req.files) {
      try {
        const inputPath = file.path;
        const outputFilename = path.basename(file.filename, path.extname(file.filename)) + '.png';
        const outputPath = path.join(outputDir, outputFilename);

        // Converter para PNG
        await sharp(inputPath)
          .toFormat('png')
          .toFile(outputPath);

        results.push({
          original: file.originalname,
          converted: outputFilename,
          success: true
        });

        converted++;

        // Limpar arquivo de entrada
        fs.unlinkSync(inputPath);
      } catch (err) {
        failed++;
        results.push({
          original: file.originalname,
          success: false,
          error: err.message
        });
      }
    }

    res.json({
      total: req.files.length,
      converted: converted,
      failed: failed,
      results: results
    });
  } catch (err) {
    res.status(500).json({ error: 'Erro no servidor: ' + err.message });
  }
});

// Rota para download de arquivo único
app.get('/download/:filename', (req, res) => {
  const filePath = path.join(outputDir, req.params.filename);
  
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Arquivo não encontrado' });
  }

  res.download(filePath, (err) => {
    if (err) {
      console.error('Erro ao fazer download:', err);
    } else {
      // Apagar arquivo após download
      fs.unlink(filePath, (unlinkErr) => {
        if (unlinkErr) console.error('Erro ao deletar arquivo:', unlinkErr);
      });
    }
  });
});

// Rota para download em ZIP (todos os arquivos)
app.get('/download-all', async (req, res) => {
  const files = fs.readdirSync(outputDir);
  
  if (files.length === 0) {
    return res.status(404).json({ error: 'Nenhum arquivo disponível' });
  }

  try {
    const archiver = require('archiver');
    const archive = archiver('zip', { zlib: { level: 9 } });

    res.attachment('imagens-convertidas.zip');
    archive.pipe(res);

    for (const file of files) {
      const filePath = path.join(outputDir, file);
      archive.file(filePath, { name: file });
    }

    await archive.finalize();

    // Limpar pasta após download
    setTimeout(() => {
      files.forEach(file => {
        fs.unlinkSync(path.join(outputDir, file));
      });
    }, 2000);
  } catch (err) {
    res.status(500).json({ error: 'Erro ao criar ZIP: ' + err.message });
  }
});

// Rota para listar arquivos
app.get('/api/files', (req, res) => {
  try {
    const files = fs.readdirSync(outputDir);
    res.json({ files: files });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota para health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`\n✓ Conversor JFIF → PNG rodando em http://localhost:${PORT}`);
  console.log(`✓ Abra seu navegador e acesse: http://localhost:${PORT}\n`);
});
