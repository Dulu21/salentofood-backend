const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Chiave segreta per JWT
const JWT_SECRET = 'il_tuo_segreto';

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
router.get('/protected-data', verifyToken, async (req, res) => {
    const userId = req.user.id; // Prendi l'ID dell'utente dal token

    try {
        const user = new User();
        const dataUser = await user.getUserById(userId);
        if (!dataUser) {
            console.log('User', dataUser);
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ name: dataUser.nome, venditore: dataUser.venditore}); // Restituisci solo il nome
    } catch (err) {
        return res.status(500).json({ error: 'Database error' });
    }
});

// Endpoint per la registrazione
router.post('/register', async (req, res) => {
    const { firstName, lastName, email, telefono, password } = req.body;
    const user = new User();
    try {
        await user.registerUser(firstName, lastName, email, password, telefono);
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database error' });
    }
});

// Endpoint per il login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const u = new User();
    try {
        const user = await u.loginUser(email, password); // Usa DbManager per il login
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

module.exports = router;