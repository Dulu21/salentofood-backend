const express = require('express');
const router = express.Router();
const User = require('../models/User');

/* Get user */
router.get('/users', async (req, res) => {
    try {
        const user = new User(); // Crea un'istanza della classe User
        const users = await user.showUser(); // Chiama il metodo showUser
        res.status(200).json(users); // Restituisci i dati degli utenti come JSON
    } catch (err) {
        console.error('Errore nella visualizzazione degli utenti', err);
        res.status(500).json({ message: 'Errore durante il recupero degli utenti' });
    }
});

module.exports = router;
