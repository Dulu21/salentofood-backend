const express = require('express');
const cors = require('cors');
const app = express();
const productRouter = require('./routes/ProductRouters');
const cartRouter = require('./routes/CartRouters');
const loginRouter = require('./routes/LoginRouters');
const userRouter = require('./routes/UserRouters');
const orderRouter = require('./routes/OrdersRouters');
const imageRouter = require('./routes/ImageRouters');

// Middleware
app.use(cors()); // Abilita CORS per tutte le richieste
app.use(express.json());
const port = 5000;

/*Endpoint login utente*/
app.use('/api', loginRouter);

/*Endpoint User*/
app.use('/api', userRouter);

/*Endopint Prodotti*/
app.use('/api', productRouter);

/*Endpoint carello*/
app.use('/api', cartRouter);

/*Endpoint ordini*/
app.use('/api', orderRouter);

/*Endpoint immagini*/
app.use('/api', imageRouter);

// Avvio del server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});