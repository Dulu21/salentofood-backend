// ManageProducts.jsx
import React, { useEffect, useState } from 'react';

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/users'); // Chiamata all'endpoint
                const data = await response.json();
                setUsers(data); // Imposta i dati degli utenti
            } catch (error) {
                console.error('Errore nel recupero degli utenti:', error);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div>
            <h1>Lista Utenti</h1>
            <ul>
                {users.map(user => (
                    <li key={user.id}>{user.name} - {user.email}</li>
                ))}
            </ul>
        </div>
    );
}




export default UserList;
