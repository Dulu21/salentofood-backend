const express = require('express');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Verifica e crea la cartella di upload se non esiste
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configurazione di multer per gestire l'upload del file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir); // Cartella dove verranno salvate le immagini temporaneamente
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Aggiungi un timestamp al nome del file
  }
});

// Limita la dimensione del file a 10MB
const upload = multer({ 
  storage: storage, 
  limits: { fileSize: 10 * 1024 * 1024 } // Limite a 10 MB per file
});

// Configurazione Cloudinary
cloudinary.config({
  cloud_name: 'dkzsiptl4',
  api_key: '977892153335557',
  api_secret: 'D1juChLC6gk-IKKGE9CGoq2dN6c',
});

// Endpoint per caricare l'immagine
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    // Carica l'immagine su Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path);

    // Elimina il file temporaneo dal server dopo il caricamento
    fs.unlinkSync(req.file.path);

    // Salva l'ID dell'immagine nel database (se necessario)
    const imageId = result.public_id; // ID dell'immagine su Cloudinary
    console.log('ID immagine salvato nel database:', imageId);

    // Restituisci l'URL dell'immagine caricata
    res.json({ url: result.secure_url, imageId: imageId });
  } catch (error) {
    console.error('Errore durante l\'upload dell\'immagine:', error);
    res.status(500).json({ error: 'Errore durante l\'upload dell\'immagine' });
  }
});

module.exports = router;
