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


router.delete('/users/:id', async (req, res) => {
    try {
        const user = new User();
        const result = await user.deleteUser(req.params.id);
        res.status(200).json({ message: 'Utente eliminato con successo' });
    } catch (err) {
        console.error('Errore durante l\'eliminazione dell\'utente', err);
        res.status(500).json({ message: 'Errore durante l\'eliminazione dell\'utente' });
    }
});

router.put('/users/:id', async (req, res) => {
    const { nome, cognome, email } = req.body;
    const userId = req.params.id;
    try {
        const user = new User();
        const result = await user.updateUser(userId, nome, cognome, email);
        res.status(200).json({ message: 'Utente aggiornato con successo' });
    } catch (err) {
        console.error('Errore durante l\'aggiornamento dell\'utente', err);
        res.status(500).json({ message: 'Errore durante l\'aggiornamento dell\'utente' });
    }
});

/* Get user by ID (in questo caso userId potrebbe essere passato come parametro) */
router.get('/users/:id', async (req, res) => {
    const userId = req.params.id; // Prendi l'id dell'utente dalla richiesta
    try {
        const user = new User();
        const userData = await user.getUserById(userId); // Usa il metodo per ottenere l'utente
        if (!userData) {
            return res.status(404).json({ message: 'Utente non trovato' });
        }
        res.status(200).json(userData); // Restituisci i dati dell'utente come JSON
    } catch (err) {
        console.error('Errore nella visualizzazione dell\'utente', err);
        res.status(500).json({ message: 'Errore durante il recupero dell\'utente' });
    }
});




module.exports = router;
