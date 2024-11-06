const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Rotta per inserimento di un prodotto
router.post('/products', async (req, res) => {
    const { productName, productDescription, productPrice, quantity, category, imageId } = req.body;
    const product = new Product();
    // Chiamata al metodo insertProduct con l'imageId
    product.insertProduct(productName, productDescription, productPrice, quantity, category, imageId)
        .then((result) => {
            res.status(201).json({ message: 'Prodotto inserito con successo', result });
        })
        .catch((error) => {
            console.error('Errore nell\'inserimento dei prodotti nel backend:', error);
            res.status(500).json({ message: 'Errore nell\'inserimento dei prodotti nel backend' });
        });
});


router.get('/getProducts', (req, res) => {
    const category = req.query.category; // Ottieni la categoria dalla query string
    console.log('Categoria richiesta:', category); // Log della categoria
    const product = new Product();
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

//rotta per visualizzare le categorie
router.get('/categories', async (req, res) => {
    try {
        const product = new Product();
        const categories = await product.getCategories();
        console.log('Categorie:', categories); // Verifica cosa viene restituito
        res.json(categories);
    } catch (error) {
        console.error('Errore durante il recupero delle categorie:', error);
        res.status(500).json({ error: 'Errore durante il recupero delle categorie' });
    }
});



/*Visualizzazione di un singolo prodotto*/
router.get('/getProductDetails', (req, res) => {
    const id = req.query.id; // Ottieni l'ID dalla query string
    const product = new Product();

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

module.exports = router;