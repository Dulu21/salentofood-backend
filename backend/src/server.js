const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const dbManager = require('./modules/DbManager'); // Importa l'istanza di DbManager
const product = require('./models/Product');
const app = express();
const port = 5000;

// Chiave segreta per JWT
const JWT_SECRET = 'il_tuo_segreto';

// Middleware
app.use(cors()); // Abilita CORS per tutte le richieste
app.use(express.json());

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
app.get('/api/protected-data', verifyToken, async (req, res) => {
  const userId = req.user.id; // Prendi l'ID dell'utente dal token

  try {
    const user = await dbManager.getUserById(userId); // Usa DbManager per ottenere i dati dell'utente
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ name: user.nome }); // Restituisci solo il nome
  } catch (err) {
    return res.status(500).json({ error: 'Database error' });
  }
});

// Endpoint per la registrazione
app.post('/api/register', async (req, res) => {
  const { firstName, lastName, email, password } = req.body;

  try {
    await dbManager.registerUser(firstName, lastName, email, password); // Usa DbManager per la registrazione
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

// Endpoint per il login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await dbManager.loginUser(email, password); // Usa DbManager per il login
    if (!user) {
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
  } catch (error) {
    console.error('Error during login:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/getProducts', (req, res) => {
  const category = req.query.category; // Ottieni la categoria dalla query string

  console.log('Categoria richiesta:', category); // Log della categoria

  product.getProducts(category)
    .then(products => {
      console.log('Prodotti trovati:', products); // Log dei prodotti trovati
      res.json(products);
    })
    .catch(error => {
      console.error('Database error:', error);
      res.status(500).json({ error: 'Database error' });
    });
});

app.get('/api/getProductDetails', (req, res) => {
  const id = req.query.id; // Ottieni l'ID dalla query string

  if (isNaN(id) || id <= 0) {
    // ID non valido
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  product.getProductsDetails(id)
    .then(product => {
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      console.log("Prodotto trovato", product);
      res.json(product);
    })
    .catch(error => {
      console.error('Database error:', error);
      res.status(500).json({ error: 'Database error' });
    });
});



// Avvio del server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});