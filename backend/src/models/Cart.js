/*Classe carello*/
const dbManager = require('../modules/DbManager');

class Cart {

    constructor(userId, productId, quantity) {
        this.idUser = userId;
        this.productId = productId;
        this.quantity = quantity;
    }

    /*Visualizzare il carello dell'utente*/
    getCart(userId) {
        let query = 'SELECT carrello_prodotti.*, prodotto.prezzo FROM carrello_prodotti INNER JOIN carrelli ON carrello_prodotti.carrello_id = carrelli.utente_id INNER JOIN prodotto ON carrello_prodotti.prodotto_id = prodotto.id WHERE carrello_prodotti.carrello_id = 1';
        return new Promise((resolve, reject) => {
            dbManager.query(query, userId, (err, result) => {
                if (err) {
                    console.error('Errore nel recupero degli utenti:', err);
                    return reject(err);
                }
                resolve(result);
            })
        });
    }

    /*Inserire prodotti nel carello*/
    insertProduct(userId, productID, quantity) {
        let query = 'INSERT INTO carrello_prodotti (carrello_id, prodotto_id, quantita) VALUES (?, ?, ?)';
        const cart = new Cart(userId, productID, quantity);
        return new Promise((resolve, reject) => {
            dbManager.query(query, [userId, productID, quantity], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }

    /*Togliere prodotto dal carello*/
    deleteProduct(userId, productId, quantity) {
        let query = 'DELETE FROM carrello_prodotti WHERE carrello_id=? AND prodotto_id=? AND quantita=?';
        const cart = new Cart(userId, productId, quantity);
        return new Promise((resolve, reject) => {
            dbManager.query(query, [userId, productId, quantity], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }

    /*Aggiornare quantità nel carello*/
    updateQuantity(userId, productId, quantity) {
        // La query corretta per aggiornare la quantità del prodotto nel carrello
        const query = 'UPDATE carrello_prodotti SET quantita = ? WHERE carrello_id = ? AND prodotto_id = ?';

        return new Promise((resolve, reject) => {
            // Passa la quantità, l'ID del carrello e l'ID del prodotto
            dbManager.query(query, [quantity, userId, productId], (err, result) => {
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