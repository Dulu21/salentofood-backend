const dbManager = require('../modules/DbManager');
const bcrypt = require('bcrypt');

class User {
    
    constructor(id, name, surname, email, password, tel, venditore) {
        this.id = id;
        this.name = name;
        this.surname = surname;
        this.email = email;
        this.password = password;
        this.tel = tel;
        this.venditore = venditore;
    }

    async registerUser(firstName, lastName, email, password, telefono) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const query = 'INSERT INTO utente (nome, cognome, email, password, telefono) VALUES (?, ?, ?, ?, ?)';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [firstName, lastName, email, hashedPassword, telefono], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }


    loginUser(email, password) {
        const query = 'SELECT * FROM utente WHERE email = ?';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [email], async (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                const user = results[0];
                const isMatch = await bcrypt.compare(password, user.password);
                if (!isMatch) return resolve(null);
                resolve(user);
            });
        });
    }

    getUserById(userId) {
        const query = 'SELECT id, nome, cognome, email, venditore FROM utente WHERE id = ?'; // Aggiungi venditore
        return new Promise((resolve, reject) => {
            dbManager.query(query, [userId], (err, results) => {
                if (err) return reject(err);
                if (results.length === 0) return resolve(null);
                resolve(results[0]); // Restituisce l'oggetto utente incluso il campo venditore
            });
        });
    }

    //mostra gli utenti registrati in gestione utenti
    showUser() {
        const query = 'SELECT * FROM utente';
        return new Promise((resolve, reject) => {
            dbManager.query(query, (err, result) => {
                if (err) {
                    return reject(err);
                }
                console.log('Utenti restituiti:', result); // Aggiungi questo log
                resolve(result);
            });
        });
    }


    deleteUser(userId) {
        const query = 'DELETE FROM utente WHERE id = ?';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [userId], (err, result) => {
                if (err) return reject(err);
                resolve(result);
            });
        });
    }
    
    updateUser(userId, nome, cognome, email) {
        const query = 'UPDATE utente SET nome = ?, cognome = ?, email = ? WHERE id = ?';
        return new Promise((resolve, reject) => {
            dbManager.query(query, [nome, cognome, email, userId], (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }


    
    
    
    
}

module.exports = User;