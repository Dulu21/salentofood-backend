/*Rotte per il carello*/
const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// GET cart
router.get('/cart', async (req, res) => {
    console.log('Metodo get carrello');
    try {
        const userId = req.query.userId; // Assicurati di inviare userId come query parameter
        const cartItem = new Cart();
        const cartData = await cartItem.getCart(userId);
        res.status(200).json(cartData);
    } catch (err) {
        console.error('Errore nel recupero del carrello:', err);
        res.status(500).json({ message: 'Errore nel recupero del carrello' });
    }
});

router.post('/cart', (req, res) => {
    const { userId, productID, quantity } = req.body;
    const cart = new Cart(); // Crea un'istanza della classe Cart

    cart.insertProduct(userId, productID, quantity)
        .then(() => {
            res.status(200).json({ message: 'Prodotto inserito nel carrello con successo' }); // Risposta positiva
        })
        .catch((error) => {
            console.error('Errore nell\'inserimento dei prodotti nel carrello:', error);
            res.status(500).json({ message: 'Errore nell\'inserimento dei prodotti nel carrello' }); // Risposta in caso di errore
        });
});

router.delete('/cart', (req, res) => {
    const cart = new Cart(); // Crea un'istanza della classe Cart
    const { userId, productId, quantity } = req.body;
    if (!userId || !productId) {
        return res.status(400).json({ message: 'userId e productID sono obbligatori' });
    }
    cart.deleteProduct(userId, productId, quantity)
        .then(() => {
            res.status(200).json({ message: 'Prodotto eliminato dal carello' });
        })
        .catch((error) => {
            console.error('Errore nell\'eliminare il prodotto dal carello', error);
            res.status(500).json({ message: 'Errore nell\'eliminare il prodotto dal carello' });
        });
});

router.put('/cart', (req, res) => {
    const cart = new Cart();
    const { cartId, productId, quantity } = req.body;
    if (!cartId || !productId || quantity === undefined) {
        return res.status(400).json({ message: 'userId, productID e quantity sono obbligatori' });
    }
    console.log('CartId:', cartId, 'productId:', productId, 'quantity:', quantity);

    cart.updateQuantity(cartId, productId, quantity)
        .then(() => {
            res.status(200).json({ message: 'Carello aggiornato' });
        })
        .catch((error) => {
            console.error('Errore nell\'aggiornare il prodotto dal carello', error);
            res.status(500).json({ message: 'Errore nell\'aggiornare il prodotto dal carello' });
        });
});

module.exports = router;