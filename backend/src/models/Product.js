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
            console.log("Categoria: ", categoryId);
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

    static getProductsDetails(id) {
        let query = 'SELECT * FROM prodotto WHERE id = ?';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [id], (err, result) => {
                if (err) {
                    // Gestisci l'errore
                    console.error(err);
                    return reject(err);
                }
                if (result.length === 0) {
                    // Se non ci sono risultati, rigetta la Promise
                    return reject(new Error("Product not found"));
                }
                // Creazione dell'istanza del prodotto
                const product = new Product(
                    result[0].id,
                    result[0].nome,        // Cambia da `name` a `nome` per corrispondere ai nomi del DB
                    result[0].descrizione, // Cambia da `description` a `descrizione`
                    result[0].prezzo,      // Cambia da `price` a `prezzo`
                    result[0].quantita,    // Cambia da `amount` a `quantita`
                    result[0].immagine_url,
                    result[0].categoria_id  // Cambia da `category_id` a `categoria_id`
                );

                // Risolvi la Promise con il prodotto creato
                resolve(product);
            });
        });
    }

}

module.exports = Product;
