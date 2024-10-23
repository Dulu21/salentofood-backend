const mysql = require('mysql');


class DbManager {
    
    constructor() {
        this.db = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: "",
            database: 'salento_db',
            port: 3377
        });

        // Connect to database
        this.db.connect((err) => {
            if (err) throw err;
            console.log('Connected to the database!');
        });
    }

    query(sql, params, callback) {
        this.db.query(sql, params, callback);
    }

}

module.exports = new DbManager();