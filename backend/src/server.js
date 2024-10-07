const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Carica le variabili di ambiente dal file .env

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Per gestire il parsing di JSON

// Esempio di un endpoint API
app.get('/api/data', (req, res) => {
  res.json({ message: 'Hello from the backend!' });
});

// Avvia il server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`); // Usa template string con backtick
});
