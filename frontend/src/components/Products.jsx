// src/components/Products.jsx
import React from 'react';
import './styles/Product.css'; 

const Product = ({ id, name, description, price, amount, img }) => {
    const imageUrl = `https://res.cloudinary.com/dkzsiptl4/image/upload/${img}`; // Costruisci l'URL completo usando il public_id

    return (
        <div className="product-card">
            <img src={imageUrl} alt={name} />
            <h3>{name}</h3>
            <p>{description}</p>
            <p>Prezzo: €{price.toFixed(2)}</p>
            <p>Disponibilità: {amount}</p>
        </div>
    );
};

export default Product;
