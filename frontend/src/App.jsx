import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import NavBar from './components/NavBar';
import ProductDetails from './pages/ProductDetails';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    const [username, setUsername] = useState('');

    return (
        <BrowserRouter>
            <Main username={username} setUsername={setUsername} />
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />
                <Route path='/products/:category' element={<PrivateRoute><ProductList /></PrivateRoute>} />
                <Route path="/product/:productId" element={<ProductDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

// Componente Main che gestisce l'autenticazione e il fetch del nome utente
function Main({ username, setUsername }) {
    const navigate = useNavigate(); // Usato solo in questo componente

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUsername(''); // Resetta l'username allo stato iniziale
        navigate("/login");
    };

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setUsername('');
                navigate("/login");
                return;
            }

            try {
                const response = await fetch("http://localhost:5000/api/protected-data", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    const result = await response.json();
                    setUsername(result.name); // Imposta il nome utente
                } else {
                    handleLogout();
                }
            } catch (error) {
                handleLogout();
            }
        };

        fetchData();
    }, [navigate, setUsername]);

    return <NavBar username={username} onLogout={handleLogout} />;
}

export default App;
