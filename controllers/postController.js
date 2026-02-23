
const connection = require('../data/db.js');

//  INDEX (Lista di tutti i post)
const index = (req, res) => {
    const sql = 'SELECT * FROM posts';
    connection.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });
        res.json(results);
    });
};

// : SHOW (Dettaglio di un singolo post)
const show = (req, res) => {
    const id = req.params.id; // Recuperiamo l'ID dall'URL
    const sql = 'SELECT * FROM posts WHERE id = ?';

    connection.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ error: 'Database query failed' });

        // Se results è vuoto, il post con quell'ID non esiste
        if (results.length === 0) return res.status(404).json({ error: 'Post non trovato' });

        // Restituiamo solo l'oggetto del post (il primo elemento dell'array)
        res.json(results[0]);
    });
};

// DESTROY (Eliminazione di un post)
const destroy = (req, res) => {
    const id = req.params.id;
    const sql = 'DELETE FROM posts WHERE id = ?';

    connection.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore nel database durante l\'eliminazione' });
        }
        res.sendStatus(204);
    });
};

// Esportiamo le funzioni per usarle in routers/posts.js
module.exports = {
    index,
    show,
    destroy
};

