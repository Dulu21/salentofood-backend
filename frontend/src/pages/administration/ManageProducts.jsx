import React, { useState, useEffect } from 'react';

function NewProductForm() {
    const [formValues, setFormValues] = useState({
        productName: '',
        productDescription: '',
        productPrice: '',
        quantity: '',
        category: ''
    });

    const [categories, setCategories] = useState([]);

    // Funzione per recuperare le categorie dal server
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/categories');
                const data = await response.json();
                console.log('Dati categorie:', data); // Verifica la struttura della risposta
                setCategories(data);
            } catch (error) {
                console.error('Errore durante il recupero delle categorie:', error);
            }
        };
    
        fetchCategories();
    }, []);
    

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormValues({ ...formValues, [name]: value });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formValues)
            });
            if (response.ok) {
                console.log('Prodotto inserito con successo');
            }
        } catch (error) {
            console.error('Errore durante l\'inserimento del prodotto:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" name="productName" placeholder="Nome prodotto" value={formValues.productName} onChange={handleInputChange} required />
            <input type="text" name="productDescription" placeholder="Descrizione prodotto" value={formValues.productDescription} onChange={handleInputChange} required />
            <input type="number" name="productPrice" placeholder="Prezzo" value={formValues.productPrice} onChange={handleInputChange} required />
            <input type="number" name="quantity" placeholder="Quantità" value={formValues.quantity} onChange={handleInputChange} required />
            
            {/* Dropdown per le categorie */}
            <select name="category" value={formValues.category} onChange={handleInputChange} required>
                <option value="">Seleziona una categoria</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.nome}</option>
                ))}
            </select>

            
            {/* Dropdown per le categorie */}
            <select name="category" value={formValues.category} onChange={handleInputChange} required>
                <option value="">Seleziona una categoria</option>
                {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.nome}</option>
                ))}
            </select>

            <button type="submit">Inserisci Prodotto</button>
        </form>
    );
}

export default NewProductForm;
