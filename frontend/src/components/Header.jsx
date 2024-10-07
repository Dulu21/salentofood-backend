import React from "react";
import './styles/Header.css';

function Header() {
    const search =  "/images/icons_ricerca.png";
    return (
        <header className="header-container">
            <div className="logo">
                <h1>SalentoFood</h1>
                <img />
            </div>
            <div className="search-container">
                <input type="text" placeholder="Cerca prodotto" />
                <button className="search-button">
                    <img className="img_search" src={search}/>
                </button>

            </div>
            <div className="user-options">
                <button>Registrati</button>
                <button>Login</button>
                <div className="cart-icon">🛒</div>
            </div>
        </header>
    );
};

export default Header;