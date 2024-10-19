const express = require('express');
const router = express.Router();
const User = require('../models/User');


/*Get user*/
router.get('/api/users', async (req, res) => {

    const user = new User();
    user.showUser()
        .then(() => {
            res.status(200).json(user); // Restituisce i dati come JSON
        }).catch((err) => {
            console.error('Errore nella visualizzazione degli utenti',err);
            res.status(500).json({ message: 'Errore durante il recupero degli utenti' });

        });
});

module.exports = router;