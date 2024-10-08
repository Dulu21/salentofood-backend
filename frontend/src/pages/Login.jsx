import "../components/styles/RegisterForm.css";
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom"; // Importa Link

export default function Login() {
  const [values, setValues] = useState({
    email: "",
    password: ""
  });

  const [submitted, setSubmitted] = useState(false);
  const [valid, setValid] = useState(false);
  const navigate = useNavigate(); // Hook per la navigazione

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setValues((values) => ({
      ...values,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (values.email && values.password) {
      try {
        const response = await fetch('http://localhost:5000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (response.ok) {
          const data = await response.json();
          localStorage.setItem('token', data.token); // Memorizza il token in localStorage
          setValid(true);
          navigate('/'); // Redireziona alla Home
        } else {
          console.error('Login failed');
        }
      } catch (error) {
        console.error('Server error', error);
      }
    }
    setSubmitted(true);
  };

  return (
    <div className="form-container">
      <form className="login-form" onSubmit={handleSubmit}>
        {submitted && valid && (
          <div className="success-message">
            <h3>Login successful!</h3>
          </div>
        )}
        {!valid && (
          <input
            className="form-field"
            type="email"
            placeholder="Email"
            name="email"
            value={values.email}
            onChange={handleInputChange}
            required
          />
        )}

        {!valid && (
          <input
            className="form-field"
            type="password"
            placeholder="Password"
            name="password"
            value={values.password}
            onChange={handleInputChange}
            required
          />
        )}

        {!valid && (
          <button className="form-field" type="submit">
            Login
          </button>
        )}
      </form>
      
      {/* Bottone per andare alla pagina di registrazione */}
      <div className="register-link">
        <p>Non hai un account? <Link to="/register">Registrati qui</Link></p>
      </div>
    </div>
  );
}
