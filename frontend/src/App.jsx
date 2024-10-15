import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import NavBar from './components/NavBar';
import ProductDetails from './pages/ProductDetails';
import Dashboard from './pages/administration/Dashboard';
import ManageProducts from './pages/administration/ManageProducts';
import ManageOrders from './pages/administration/ManageOrders';
import ManageUsers from './pages/administration/ManageUsers';
import Cart from './pages/Cart'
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
                <Route path="/cart" element={<Cart />} />
                <Route path='/' element={<Home />} />
                <Route path='/products/:category' element={<ProductList />} />
                <Route path="/product/:productId" element={<ProductDetails />} />
                {/* Rotte protette */}
                <Route path='/dashboard' element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path='/manage-products' element={<PrivateRoute><ManageProducts /></PrivateRoute>} />
                <Route path='/manage-orders' element={<PrivateRoute><ManageOrders /></PrivateRoute>} />
                <Route path='/manage-users' element={<PrivateRoute><ManageUsers /></PrivateRoute>} />
                {/* Rotta pubblica */}
                
            </Routes>
        </BrowserRouter>
    );
}

// Componente Main che gestisce l'autenticazione e il fetch del nome utente
function Main({ username, setUsername }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUsername('');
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
                    setUsername(result.name);
                } else {
                    handleLogout();
                }
            } catch (error) {
                handleLogout();
            }
        };

        fetchData();
    }, [navigate, setUsername]);

    return username ? <NavBar username={username} onLogout={handleLogout} /> : null;
}

export default App;
