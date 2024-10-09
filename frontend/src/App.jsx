// src/App.jsx
import React from 'react';
import Home from './pages/Home'; 
import Register from './pages/Register'; 
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Componente per proteggere le route
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token'); // Controlla se il token è presente
  return token ? children : <Navigate to="/login" />; // Se non c'è il token, redireziona al login
};

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} /> 
                <Route path='/products/:category' element={<PrivateRoute><ProductList /></PrivateRoute>} />
                {/* La route Home è protetta */}
            </Routes>
        </BrowserRouter>
    );
}

export default App;
