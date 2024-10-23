const express = require('express');
const router = express.Router();
const Orders = require('../models/Orders');

router.get('/orders', async (req, res) => {
    try {
        const orders = new Orders(); // Crea un'istanza della classe Orders
        const order = await orders.getOrders(); // Chiama il metodo getOrders
        res.status(200).json(order); // Restituisci i dati degli ordini come JSON
    } catch (err) {
        console.error('Errore nella visualizzazione degli ordini', err);
        res.status(500).json({ message: 'Errore durante il recupero degli ordini', error: err });
    }
});

module.exports = router;
