const dbManager = require('../modules/DbManager');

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


}


module.exports = User;