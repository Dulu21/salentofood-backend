// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../components/NavBar";
import Categories from "../components/Categories";
import Header from "../components/Header";
import NewsLetter from "../components/NewsLetter";
import { useNavigate } from 'react-router-dom';

function Home() {
  const [data, setData] = useState([]);
  const [username, setUsername] = useState(''); // Stato per il nome utente
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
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
  }, [navigate]);
  

  return (
    <>
      <Header username={username} onLogout={handleLogout} />
      <div>
        <Navbar />
        <Categories />
        <NewsLetter />
      </div>
    </>
  );
}

export default Home;
