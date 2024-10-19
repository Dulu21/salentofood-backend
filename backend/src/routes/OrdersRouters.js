const express = require('express');
const router = express.Router();
const Orders = require('../models/Orders');



router.get('/orders', async (req, res) => {
    const order = new Orders();
    order.getOrders()
        .then(() => {
            res.status(200).json(order); // Restituisce i dati come JSON
        }).catch((err) => {
            console.error('Errore durante il recupero degli ordini', err);
            res.status(500).json({ message: 'Errore durante il recupero degli ordini' });
        })
});

module.exports = router;