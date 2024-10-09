import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams } from 'react-router-dom'; // Importa useParams
import Product from "../components/Products";
import './styles/ProductList.css';

const ProductList = () => {
    const { category } = useParams(); // Ottieni la categoria dall'URL
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);

    const fetchProducts = () => {
        axios.get(`http://localhost:5000/api/getProducts?category=${category}`) // Passa la categoria come query string
            .then(res => {
                console.log('Dati ricevuti:', res.data); // Stampa i dati ricevuti
                setProducts(res.data); // Aggiorna lo stato con i dati ricevuti
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setError('Error fetching products.'); // Gestisci l'errore
            });
    };

    useEffect(() => {
        fetchProducts();
    }, [category]); // Usa category come dipendenza

    return (
        <div>
            {error && <p>{error}</p>} {/* Mostra l'errore se presente */}
            <h2>Prodotti in Categoria: {category}</h2>
            <div className="product-list">
                {products.map(product => (
                    <Product
                        key={product.id}
                        id={product.id}
                        name={product.name} // Usa 'name' come nel database
                        description={product.description} // Usa 'description' come nel database
                        price={product.price} // Usa 'price' come nel database
                        amount={product.amount} // Usa 'amount' come nel database
                        img={product.img} // Usa 'img' come nel database
                        category_id={product.category_id} // Usa 'category_id' come nel database
                    />
                ))}
            </div>
        </div>
    );
};

export default ProductList;
