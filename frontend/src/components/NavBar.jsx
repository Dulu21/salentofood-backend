import React from 'react';
import { useNavigate, Link } from 'react-router-dom'; // Import Link here
import './styles/Navbar.css';

function Navbar({ username, onLogout }) {
    const navigate = useNavigate();
    const searchIcon = "/images/icons_ricerca.png";

    const handleCategoryChange = (event) => {
        const selectedCategory = event.target.value; // Ottieni la categoria selezionata
        if (selectedCategory) {
            navigate(`/products/${selectedCategory}`); // Naviga alla pagina della categoria
        }
    };
    
    return (
        <header className="header-navbar-container">
            <div className="top-navbar"> {/* Sezione superiore */}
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
                    {/* Wrap the cart icon in a Link component */}
                    <Link to="/cart" className="cart-icon">🛒</Link>
                </div>
            </div>
            <div className="navbar"> {/* Sezione inferiore */}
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
                    <li><Link to="/dashboard">Dashboard</Link></li>
                </ul>
            </div>
        </header>
    );
}

export default Navbar;
