// ROUTE PER GLI ATTORI CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutti gli attori che hanno recitato in un Contenuto
router.get('/:IdContenuto', (req, res) =>{
    const { idContenuto } = req.params; 

    const query = `
        SELECT a.NomeAttore, a.CognomeAttore
        FROM AttoriContenuti ac
        JOIN Attori a ON ac.IdAttore = a.IdAttore
        WHERE ac.IdContenuto = ?;`; 

    // Gestione degli errori
    db.all(query, [idContenuto], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero degli attori: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Attori trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni tutti i contenuti in cui ha recitato un determinato attore
router.get('/search', (req, res) =>{
    const { nome = '', cognome = '' } = req.query;

    const query = `
        SELECT c.*
        FROM AttoriContenuti ac
        JOIN Contenuti c ON ac.IdContenuto = c.IdContenuto
        JOIN Attori a ON ac.IdAttore = a.IdAttore
        WHERE (LOWER(a.NomeAttore) LIKE '%' || LOWER(?) || '%' 
              OR LOWER(a.CognomeAttore) LIKE '%' || LOWER(?) || '%');`; 

    // Gestione degli errori
    db.all(query, [`%${nome || ''}%`, `%${cognome || ''}%`], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero degi contenuti: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Contenuti trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

module.exports = router;