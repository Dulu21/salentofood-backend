const dbManager = require('../modules/DbManager');

class Product {
    constructor(id, name, description, price, amount, img, category_id) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.amount = amount;
        this.img = img;
        this.category_id = category_id;
    }

    static getProducts(category) {
        let query = 'SELECT * FROM prodotto'; // Query di base
        const categoryMap = {
            salato: 1,
            dolce: 2,
            bevande: 3,
            souvenir: 4,
        };

        if (category in categoryMap) {
            query += ' WHERE categoria_id = ?'; // Aggiungi la condizione per filtrare i prodotti
            
            const categoryId = categoryMap[category]; // Ottieni l'ID della categoria
            console.log("Categoria: ",categoryId);
            return new Promise((resolve, reject) => {
                dbManager.query(query, [categoryId], (err, results) => { // Usa categoryId
                    if (err) {
                        return reject(err); // Rifiuta la promessa in caso di errore
                    }
                    const products = results.map(product => new Product(
                        product.id,
                        product.nome,
                        product.descrizione,
                        product.prezzo,
                        product.quantita,
                        product.immagine_url,
                        product.categoria_id
                    ));
                    resolve(products); // Risolvi la promessa con i prodotti
                });
            });
        } else {
            // Se la categoria non è valida, restituisci un array vuoto o un errore
            return Promise.resolve([]); // Restituisci un array vuoto se non c'è categoria
        }
    }
}

module.exports = Product;
