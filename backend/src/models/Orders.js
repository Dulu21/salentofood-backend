const dbManager = require('../modules/DbManager');

class Orders {

    constructor(id, userId, addressId, totalPrice, status, date) {
        this.id = id; //order number
        this.userId = userId;
        this.addressId = addressId;
        this.totalPrice = totalPrice;
        this.status = status; //order status
        this.date = date;
    }

    async getOrders() {
        const query = 'SELECT * FROM ordini';
        return new Promise((resolve, reject) => {
            dbManager.query(query, (err, result) => {
                if (err) {
                    return reject(err);
                }
                resolve(result);
            });
        });
    }
}


module.exports = Orders;