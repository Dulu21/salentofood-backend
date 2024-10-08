const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const bcrypt = require('bcrypt');
const cors = require('cors');
const jwt = require('jsonwebtoken'); // si usa per jwt

const app = express();
const port = 5000;

// Chiave segreta per JWT
const JWT_SECRET = 'il_tuo_segreto';

// Middleware
app.use(cors()); // Abilita CORS per tutte le richieste
app.use(express.json());

// Configurazione del database MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: "",
  database: 'salento_db',
  port: 3377
});

// Connessione al database
db.connect((err) => {
  if (err) throw err;
  console.log('Connected to the database!');
});

// Middleware per verificare il token
const verifyToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    return res.status(403).send({ message: 'Token mancante' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: 'Token non valido' });
    }
    req.user = decoded;
    next();
  });
};

// Endpoint protetto
app.get('/api/protected-data', verifyToken, (req, res) => {
  const userId = req.user.id; // Prendi l'ID dell'utente dal token

  // Esegui la query per recuperare i dati dell'utente
  const query = 'SELECT nome FROM utente WHERE id = ?';
  db.query(query, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = results[0];
    res.json({ name: user.nome }); // Restituisci solo il nome
  });
});


// Endpoint per la registrazione
app.post('/api/register', async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    // Genera un salt e cripta la password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Salva i dati nel database
    const query = 'INSERT INTO utente (nome, cognome, email, password) VALUES (?, ?, ?, ?)';
    db.query(query, [firstName, lastName, email, hashedPassword], (err, result) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.status(201).json({ message: 'User registered successfully' });
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Endpoint per il login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const query = 'SELECT * FROM utente WHERE email = ?';
    db.query(query, [email], async (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ error: 'Database error' });
      }

      console.log('Login attempt for email:', email); // Log dell'email

      // Se non viene trovato nessun utente, restituisci un errore
      if (results.length === 0) {
        console.log('User not found');
        return res.status(400).json({ error: 'Invalid email or password' });
      }

      const user = results[0];

      // Verifica la password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        console.log('Password does not match');
        return res.status(400).json({ error: 'Invalid email or password' });
      }

      // Genera il token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email }, // Payload (informazioni)
        JWT_SECRET, // Chiave segreta per firmare il token
        { expiresIn: '1h' } // Durata del token
      );

      // Restituisci il token al frontend
      res.json({ message: 'Login successful', token });
    });
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Avvio del server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
