const dbManager = require('../modules/DbManager');

class Users {
    constructor() {
        this.db = dbManager.db; // Assumendo che stai usando DbManager
    }

    // Mostra gli utenti registrati in gestione utenti
    async showUser() {
        const query = 'SELECT * FROM `utente`';
        return new Promise((resolve, reject) => {
            this.db.query(query, (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result); // Assicurati che 'result' sia un array
            });
        });
    }
}


module.exports = new Users();


