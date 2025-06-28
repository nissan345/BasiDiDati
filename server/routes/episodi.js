// ROUTE PER GLI EPISODI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni gli episodi disponibili di una stagione di una Serie TV
router.get('/serieTV/:idContenuto/stagioni/:idStagione/episodi', (req, res) =>{
    const { idContenuto, idStagione } = req.params; 

    const query = `
        SELECT *
        FROM Episodi
        WHERE IdContenuto = ?
              AND IdStagione = ?
        ORDER BY IdEpisodio ASC;`; 

    // Gestione degli errori
    db.all(query, [idContenuto, idStagione], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero degli episodi: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }
        // Se la stagione non ha nessun episodio
        if (!rows || rows.length === 0) {
            return res.status(404).json({ error: 'Nessun episodio trovato per questa stagione' });
        }

        console.log('Episodi trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni i dettagli di una singolo episodio 
router.get('/serieTV/:idContenuto/stagioni/:idStagione/episodi/:idEpisodio', (req, res) =>{
    const { idContenuto, idStagione, idEpisodio } = req.params;

    const query = `
        SELECT e.*
        FROM Episodi
        WHERE IdContenuto = ?
              AND IdStagione = ?
              AND IdEpisodio = ?;`; 

    // Gestione degli errori
    db.get(query, [idContenuto, idStagione, idEpisodio], (err, row)=>{
       if (err) {
            console.error('Errore nel recupero dell episodio:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (!row) {
            return res.status(404).json({ error: 'Episodio non trovato' });
        }

        console.log('Episodio trovato:', row); // Debug
        res.json(row);
    });
});

module.exports = router;