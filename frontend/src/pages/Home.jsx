// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import NavBar from "../components/NavBar";
import Categories from "../components/Categories";
import Header from "../components/Header";
import NewsLetter from "../components/NewsLetter";
import { useNavigate } from 'react-router-dom';

function Home() {

  return (
    <>
      
      
      <div>
        <Categories />
        <NewsLetter />
      </div>
    </>
  );
}

export default Home;
