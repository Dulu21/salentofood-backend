import React from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './styles/Navbar.css';

function Navbar({ username, onLogout, venditore = 0 }) { // Default venditore to 0 if not passed as a prop
    const navigate = useNavigate();
    const searchIcon = "/images/icons_ricerca.png";

    // Stampa il valore di venditore nella console
    console.log("Valore di venditore:", venditore);

    const handleCategoryChange = (event) => {
        const selectedCategory = event.target.value; 
        if (selectedCategory) {
            navigate(`/products/${selectedCategory}`); 
        }
    };
    
    return (
        <header className="header-navbar-container">
            <div className="top-navbar">
                <div className="logo">
                    <p>SalentoFood</p>
                </div>
                <div className="search-container">
                    <input type="text" placeholder="Cerca prodotto" />
                    <button className="search-button">
                        <img className="img_search" src={searchIcon} alt="Search" />
                    </button>
                </div>
                <div className="user-options">
                    {username ? (
                        <>
                            <span>Benvenuto, {username}</span>
                            <button className="logout-button" onClick={onLogout}>Logout</button>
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
                    <Link to="/cart" className="cart-icon">🛒</Link>
                </div>
            </div>
            <div className="navbar">
                <ul className="nav-menu">
                    <li><Link to="/">Home</Link></li>
                    <li>
                        <select onChange={handleCategoryChange} defaultValue="">
                            <option value="" disabled>Select a category</option>
                            <option value="salato">Salato</option>  
                            <option value="dolce">Dolce</option>
                            <option value="bevande">Bevande</option>
                            <option value="souvenir">Souvenir</option>
                        </select>
                    </li>
                    <li><Link to="/login">Le nostre botteghe</Link></li>
                    <li><Link to="/register">Contatti</Link></li>
                    {venditore === 0 && (
                        <li><Link to="/dashboard">Dashboard</Link></li>
                    )}
                </ul>
            </div>
        </header>
    );
}

export default Navbar;
