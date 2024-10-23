import React, { useEffect, useState } from 'react';
import '../styles/ManageUsers.css';

function UserList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/users');
                const data = await response.json();
                console.log('Dati degli utenti:', data);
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
                {Array.isArray(users) && users.length > 0 ? (
                    users.map(user => (
                        <li key={user.id}>{user.nome} {user.cognome} - {user.email}</li> // Aggiungi cognome e usa i nomi corretti
                    ))
                ) : (
                    <li>Nessun utente disponibile</li>
                )}
            </ul>
        </div>
    );
    
}

export default UserList;
