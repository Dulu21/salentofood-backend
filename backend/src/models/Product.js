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

    getProducts(category) {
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

            return Promise.resolve([]); // Restituisci un array vuoto se non c'è categoria
        }
    }

    getProductsDetails(id) {
        let query = 'SELECT * FROM prodotto WHERE id = ?';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [id], (err, result) => {
                if (err) {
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
                    result[0].nome,
                    result[0].descrizione,
                    result[0].prezzo,
                    result[0].quantita,
                    result[0].immagine_url,
                    result[0].categoria_id
                );

                // Risolvi la Promise con il prodotto creato
                resolve(product);
            });
        });
    }

    //inserisce un nuovo prodotto tramite backend
    // Modifica il metodo insertProduct
insertProduct(productName, productDescription, productPrice, quantity, category, imageId) {
    const query = 'INSERT INTO prodotto (nome, descrizione, prezzo, quantita, categoria_id, immagine_url) VALUES (?, ?, ?, ?, ?, ?)';
    return new Promise((resolve, reject) => {
        dbManager.query(query, [productName, productDescription, productPrice, quantity, category, imageId], (err, result) => {
            if (err) {
                return reject(err);
            }
            resolve(result);
        });
    });
}


    getCategories() {
        return new Promise((resolve, reject) => {
            const query = 'SELECT * FROM categorie';
            dbManager.query(query, (err, results) => {
                if (err) {
                    return reject(err);
                }
                resolve(results);
            });
        });
    }

}

module.exports = Product;
