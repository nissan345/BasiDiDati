// ROUTE PER I GENERI CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutti i generi che sono in un contenuto
router.get('/:IdContenuto', (req, res) =>{
    const { IdContenuto } = req.params; 

    const query = `
        SELECT G.NomeGenere
        FROM GeneriContenuti GC
        JOIN Generi G ON GC.IdGenere = G.IdGenere
        WHERE GC.IdContenuto = ?;`; 

    // Gestione degli errori
    db.all(query, [IdContenuto], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero dei generi: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Generi trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

//GET -> Ottieni tutti i contenuti in cui è presente un determinato genere
router.get('/search', (req, res) =>{
    const { nome = '' } = req.query;

    const query = `
        SELECT C.*
        FROM GeneriContenuti GC
        JOIN Contenuti C ON GC.IdContenuto = C.IdContenuto
        JOIN Generi G ON GC.IdGenere = G.IdGenere
        WHERE (LOWER(G.NomeGenere) LIKE '%' || LOWER(?) || '%' );`; 

    // Gestione degli errori
    db.all(query, [nome], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero dei contenuti: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Contenuti trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

module.exports = router;