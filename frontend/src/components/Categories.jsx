import React from "react";
import { Link } from 'react-router-dom'; // Importa Link da react-router-dom
import "./styles/Category.css";

const categories = [
    { id: 1, name: 'Salato', img: 'https://www.fermente.it/wp-content/uploads/2022/06/frise-blog1-1140x599.jpg' },
    { id: 2, name: 'Dolce', img: 'https://upload.wikimedia.org/wikipedia/commons/8/82/Pasticciotto.jpg' },
    { id: 3, name: 'Bevande', img: 'https://www.orodelsalento.com/immagini/vino-rosso-salento-negroamaro-IGT-bottiglia.jpg' },
    { id: 4, name: 'Souvenir', img: 'https://www.carellaostuni.com/image/cache/catalog/prodotti_2020/pigne/pigna-con-pinoli-artigianale-turchese-250x250.jpg' }
];

function Categories() {
    return (
        <div className="categorie-container">
            <h1>Categorie</h1>
            
            <div className="categorie-grid">
                {categories.map(category => (
                    <Link key={category.id} to={`/products/${category.name.toLowerCase()}`} className="categoria-card"> {/* Modifica il percorso */}
                        <img src={category.img} alt={category.name} />
                        <h3>{category.name}</h3>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Categories;
