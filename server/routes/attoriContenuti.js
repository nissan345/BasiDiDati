// ROUTE PER GLI ATTORI CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutti gli attori che hanno recitato in un Contenuto
router.get('/:IdContenuto', (req, res) =>{
    const { IdContenuto } = req.params; 

    const query = `
        SELECT A.NomeAttore, A.CognomeAttore
        FROM  AttoriContenuti AC 
        JOIN Attori A ON AC.IdAttore = A.IdAttore
        WHERE AC.IdContenuto = ?;`; 

    // Gestione degli errori
    db.all(query, [IdContenuto], (err, rows)=>{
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
    const { nome = ''} = req.query;

    const query = `
        SELECT C.*
        FROM AttoriContenuti AC
        JOIN Contenuti C ON AC.IdContenuto = C.IdContenuto
        JOIN Attori A ON AC.IdAttore = A.IdAttore
        WHERE (LOWER(A.NomeAttore) LIKE '%' || LOWER(?) || '%';`; 

    // Gestione degli errori
    db.all(query, [`%${nome || ''}%`], (err, rows)=>{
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