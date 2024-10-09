// src/components/Products.jsx
import React from 'react';
import './styles/Product.css'; // Assicurati che il percorso sia corretto

const Product = ({ id, name, description, price, amount, img }) => {
    return (
        <div className="product-card">
            <img src={img} alt={name} />
            <h3>{name}</h3> {/* Usa 'name' per visualizzare il nome del prodotto */}
            <p>{description}</p>
            <p>Prezzo: €{price.toFixed(2)}</p> {/* Usa 'price' e formatta a due decimali */}
            <p>Disponibilità: {amount}</p> {/* Usa 'amount' per visualizzare la quantità */}
        </div>
    );
};

export default Product;
