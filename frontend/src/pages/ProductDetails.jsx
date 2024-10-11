import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom"; // Ottieni l'ID del prodotto dall'URL
import './styles/ProductDetails.css'; // Crea uno stile per questa pagina


const ProductDetails = () => {
    const { productId } = useParams(); //ottengo l'ID dall'URL
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:5000/api/getProductDetails?id=${productId}`) // Passa l'ID come query string
            .then(res => {
                setProduct(res.data);
            })
            .catch(err => {
                console.error('Error fetching product details:', err);
                setError('Error fetching product details.');
            });
    }, [productId]);
    
    
    const addToCart = () => {/*
        axios.post('http://localhost:5000/api/addToCart', {
            userId: 1, // ID dell'utente (puoi gestirlo tramite autenticazione)
            productId: product.id
        })
        .then(res => {
            console.log(res.data.message);
            // Mostra un messaggio di successo
        })
        .catch(err => {
            console.error('Error adding product to cart:', err);
        });*/
        alert("Prodotto aggiunto al carello");
    };

    
    if (!product) {
        return <p>Caricamento del prodotto</p>;
    }
    return (
        <div className="product-details">
            {error && <p>{error}</p>}
            <h1>{product.name}</h1>
            <div className="product-image">
            <img src={product.img} alt={product.name} />
            </div>
            <div className="product-info">
            <p>{product.description}</p>
            <p>Prezzo: €{product.price.toFixed(2)}</p>

            {/* Mostra "Non disponibile" se la quantità è 0 */}
            {product.amount > 0 ? (
                <button onClick={addToCart} className="add-to-cart-button">
                    Aggiungi al carrello
                </button>
            ) : (
                <p className="unavailable">Non disponibile</p>
            )}
        </div>
        </div>

    );
};

export default ProductDetails;