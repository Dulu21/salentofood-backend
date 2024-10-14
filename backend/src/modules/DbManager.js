const mysql = require('mysql');
const bcrypt = require('bcrypt');

class DbManager {
    constructor() {
        this.db = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: "",
            database: 'salento_db',
            port: 3377 
        });

        // Connessione al database
        this.db.connect((err) => {
            if (err) throw err;
            console.log('Connected to the database!');
        });
    }

    query(sql, params, callback) {
        this.db.query(sql, params, callback);
    }

    async registerUser(firstName, lastName, email, password) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const query = 'INSERT INTO utente (nome, cognome, email, password) VALUES (?, ?, ?, ?)';
        return new Promise((resolve, reject) => {
            this.db.query(query, [firstName, lastName, email, hashedPassword], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }
    
  

    async loginUser(email, password) {
        const query = 'SELECT * FROM utente WHERE email = ?';
        return new Promise((resolve, reject) => {
            this.db.query(query, [email], async (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const user = results[0];
                const isMatch = await bcrypt.compare(password, user.password);
                if (!isMatch) return resolve(null);
                resolve(user);
            });
        });
    }

    async getUserById(userId) {
        const query = 'SELECT nome FROM utente WHERE id = ?';
        return new Promise((resolve, reject) => {
            this.db.query(query, [userId], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                resolve(results[0]);
            });
        });
    }

    //inserisce un nuovo prodotto tramite backend
    async newProduct(productName, productDescription, productPrice, quantity, category) {
    
        const query = 'INSERT INTO prodotto (nome, descrizione, prezzo, quantita, categoria) VALUES (?, ?, ?, ?)';
        return new Promise((resolve, reject) => {
            this.db.query(query, [productName, productDescription, productPrice, quantity, category], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }
    
    //mostra gli utenti registrati in gestione utenti
    async showUser() {
        const query = 'SELECT * FROM `utente`';
        return new Promise((resolve, reject) => {
            this.db.query(query, (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }

    async showOrders() {
        const query = 'SELECT * FROM `ordini`';
        return new Promise((resolve, reject) => {
            this.db.query(query, (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }
}

module.exports = new DbManager(); // Esporta un'istanza di DbManager
