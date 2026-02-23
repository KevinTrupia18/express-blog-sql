
const mysql = require('mysql2');

// Creiamo la connessione
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'kevin2002',
    database: 'blog_db'
});

// Proviamo a connetterci
connection.connect((err) => {
    if (err) {
        console.error('Errore di connessione al database:', err.stack);
        return;
    }
    console.log('Connesso al database MySQL con successo!');
});

module.exports = connection;