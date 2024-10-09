import React from 'react';
import Link from './Link';
import './styles/Navbar.css';

function Navbar({children}) {
    return (
        <div className="navbar">
            
            <ul className="nav-menu">
                <li>
                    <Link to={'/'}>Categorie</Link>
                </li>
                <li>
                    <Link to={'/'}>Le nostre botteghe</Link>
                </li>
                <li>
                    <Link to={'/'}>Contatti</Link>
                </li>
            </ul>
        </div>
    );
}

export default Navbar;
