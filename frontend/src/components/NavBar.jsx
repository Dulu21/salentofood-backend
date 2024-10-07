import React from 'react';
import Link from './Link';
import './styles/Navbar.css';

function Navbar({children}) {
    return (
        <nav>
            <ul style={{ display: 'flex', justifyContent: 'space-around', margin: 0, padding: 0 }}>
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
        </nav>
    );
}

export default Navbar;
