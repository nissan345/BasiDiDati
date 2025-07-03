// ROUTE PER LE STAGIONI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni le stagioni disponibili di una determinata Serie TV
router.get('/serieTV/:idContenuto/stagioni', (req, res) =>{
    const { idContenuto } = req.params;
    const query = `
        SELECT st.*, c.DataUscita
        FROM Stagioni st
        JOIN Contenuti c ON st.IdContenuto = c.IdContenuto
        WHERE st.IdContenuto = ?;`;

    // Gestione degli errori
    db.all(query, [idContenuto], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero delle stagioni della serie: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        // Se la serie non ha nessuna stagione
        if (!rows || rows.length === 0) {
            return res.status(404).json({ error: 'Nessuna stagione trovata per questa serie' });
        }

        console.log('Stagioni trovate:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni i dettagli di una singola stagione di una specifica Serie TV
router.get('/serieTV/:idContenuto/stagioni/:idStagione', (req, res) =>{
    const { idContenuto, idStagione } = req.params;

    const query = `
        SELECT st.*, c.DataUscita
        FROM Stagioni st
        JOIN Contenuti c ON st.IdContenuto = c.IdContenuto
        WHERE st.IdContenuto = ?
              AND st.IdStagione = ?;`; 

    // Gestione degli errori
    db.get(query, [idContenuto, idStagione], (err, row)=>{
       if (err) {
            console.error('Errore nel recupero della stagione:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (!row) {
            return res.status(404).json({ error: 'Stagione non trovata' });
        }

        console.log('Stagione trovata:', row); // Debug
        res.json(row);
    });
});

module.exports = router; 
