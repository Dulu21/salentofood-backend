/*Classe carello*/
const dbManager = require('../modules/DbManager');

class Cart {

    constructor(userId, productId, quantity) {
        this.idUser = userId;
        this.productId = productId;
        this.quantity = quantity;
    }
    getCart(userId) {
        const query = `
            SELECT carrello_prodotti.*, prodotto.prezzo 
            FROM carrello_prodotti 
            INNER JOIN carrelli ON carrello_prodotti.carrello_id = carrelli.id 
            INNER JOIN prodotto ON carrello_prodotti.prodotto_id = prodotto.id 
            WHERE carrelli.utente_id = ?`;

        return new Promise((resolve, reject) => {
            dbManager.query(query, [userId], (err, result) => {
                if (err) {
                    console.error('Errore nel recupero del carrello:', err);
                    return reject(err);
                }
                resolve(result);
            });
        });
    }

    insertProduct(userId, productID, quantity) {
        const checkCartQuery = 'SELECT id FROM carrelli WHERE utente_id = ?';
        const createCartQuery = 'INSERT INTO carrelli (utente_id) VALUES (?)';
        const insertProductQuery = 'INSERT INTO carrello_prodotti (carrello_id, prodotto_id, quantita) VALUES (?, ?, ?)';

        return new Promise((resolve, reject) => {
            // Prima controlla se il carrello dell'utente esiste
            dbManager.query(checkCartQuery, [userId], (err, results) => {
                if (err) {
                    return reject(err);
                }

                let cartId;

                if (results.length > 0) {
                    // Se esiste, ottieni l'ID del carrello
                    cartId = results[0].id;
                    addProductToCart(cartId);
                } else {
                    // Se non esiste, crea un nuovo carrello e ottieni il nuovo ID
                    dbManager.query(createCartQuery, [userId], (err, result) => {
                        if (err) {
                            return reject(err);
                        }

                        cartId = result.insertId;
                        addProductToCart(cartId);
                    });
                }

                // Funzione per aggiungere il prodotto al carrello con l'ID specifico
                function addProductToCart(cartId) {
                    dbManager.query(insertProductQuery, [cartId, productID, quantity], (err, result) => {
                        if (err) {
                            return reject(err);
                        }
                        resolve(result);
                    });
                }
            });
        });
    }


    /*Togliere prodotto dal carello*/
    deleteProduct(userId, productId) {
        const query = `DELETE FROM carrello_prodotti 
            WHERE prodotto_id = ? 
            AND carrello_id = (SELECT id FROM carrelli WHERE utente_id = ?)`;

        return new Promise((resolve, reject) => {
            dbManager.query(query, [productId, userId], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }

    /*Aggiornare quantità nel carello*/
    updateQuantity(cartId, productId, quantity) {
        // La query per aggiornare la quantità del prodotto nel carrello specifico
        const query = 'UPDATE carrello_prodotti SET quantita = ? WHERE carrello_id = ? AND prodotto_id = ?';
    
        return new Promise((resolve, reject) => {
            // Passa la quantità, l'ID del carrello e l'ID del prodotto
            dbManager.query(query, [quantity, cartId, productId], (err, result) => {
                if (err) {
                    console.error('Errore nella query:', err);
                    return reject(err);
                }
                if (result.affectedRows === 0) {
                    return reject(new Error('Nessun prodotto trovato nel carrello con questi ID'));
                }
                resolve(result);
            });
        });
    }
    

}

module.exports = Cart;