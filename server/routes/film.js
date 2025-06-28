// ROUTE PER I FILM

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutti i Film disponibili
router.get('/', (req, res) =>{

    const query = `
        SELECT *
        FROM Film f
        JOIN Contenuti c ON f.IdContenuto = c.IdContenuto;`; 

    // Gestione degli errori
    db.all(query, [], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero dei contenuti: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Film trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni i dettagli di un film
router.get('/:idContenuto', (req, res) =>{
    const { idContenuto } = req.params;

    const query = `
        SELECT *
        FROM Film f
        JOIN Contenuti c ON f.IdContenuto = c.IdContenuto
        WHERE f.IdContenuto = ?;`;

    // Gestione degli errori
    db.get(query, [idContenuto], (err, row)=>{
       if (err) {
            console.error('Errore nel recupero del Film:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (!row) {
            return res.status(404).json({ error: 'Film non trovato' });
        }

        console.log('Film trovato:', row); // Debug
        res.json(row);
    });
});

module.exports = router;
