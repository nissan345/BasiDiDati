// ROUTE PER LE SERIE TV

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutte le Serie TV disponibili
router.get('/', (req, res) =>{
    const query = `
        SELECT *
        FROM SerieTV s
        JOIN Contenuti c ON s.IdContenuto = c.IdContenuto;`;

    // Gestione degli errori
    db.all(query, [], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero della Serie TV: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Serie TV trovate:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni i dettagli di una Serie TV
router.get('/:idContenuto', (req, res) =>{
    const { idContenuto } = req.params;

    const query = `
        SELECT *
        FROM SerieTV S
        JOIN Contenuti C ON S.IdContenuto = C.IdContenuto
        WHERE S.IdContenuto = ?;`; 

    // Gestione degli errori
    db.get(query, [idContenuto], (err, row)=>{
       if (err) {
            console.error('Errore nel recupero della serie TV:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (!row) {
            return res.status(404).json({ error: 'Serie TV non trovata' });
        }

        console.log('Serie TV trovata:', row); // Debug
        res.json(row);
    });
});

module.exports = router; 
