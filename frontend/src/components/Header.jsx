import React from "react";
import { Link } from "react-router-dom";
import './styles/Header.css';

function Header({ username, onLogout }) {
    const search = "/images/icons_ricerca.png";

    return (
        <header className="header-container">
            <div className="logo">
                <img />
                <p>SalentoFood</p>
                
            </div>
            <div className="search-container">
                <input type="text" placeholder="Cerca prodotto" />
                <button className="search-button">
                    <img className="img_search" src={search} />
                </button>
            </div>
            <div className="user-options">
                {username ? ( // Controlla se l'utente è autenticato
                    <>
                        <span>Benvenuto, {username}</span> {/* Visualizza il nome utente */}
                        <button className="logout-button" onClick={onLogout}>Logout</button> {/* Pulsante di logout */}
                    </>
                ) : (
                    <>
                        <Link to="/register">
                            <button>Registrati</button>
                        </Link>
                        <Link to="/login">
                            <button>Login</button>
                        </Link>
                    </>
                )}
                <div className="cart-icon">🛒</div>
            </div>
        </header>
    );
};

export default Header;
