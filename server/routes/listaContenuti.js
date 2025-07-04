// ROUTE PER LA LISTA CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

//GET -> Ottieni tutti i Contenuti scelti da un utente 
router.get('/utente/:idUtente', (req, res) =>{
    const { idUtente } = req.params;

    const query = `
        SELECT *
        FROM ListaContenuti LC
        JOIN Contenuti C ON LC.IdContenuto = C.IdContenuto
        WHERE LC.IdUtente = ?;`;  

    // Gestione degli errori
    db.all(query, [idUtente], (err, rows)=>{
        if (err) {
            console.error('Errore nel recupero dei contenuti: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        console.log('Contenuti trovati:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
    });
});

// POST -> Aggiungi un contenuto alla lista di un utente
router.post('/salva', (req, res) => {
    const { IdUtente, IdContenuto } = req.body;

    if (!IdUtente || !IdContenuto) {
        return res.status(400).json({ error: 'IdUtente e idContenuto sono obbligatori' });
    }

    // Verifica se il contenuto è già presente nella lista
    const checkQuery = `
        SELECT 1 FROM ListaContenuti
        WHERE IdUtente = ? AND IdContenuto = ?;`;

    db.get(checkQuery, [IdUtente, IdContenuto], (err, row) => {
        if (err) {
            console.error('Errore nel controllo duplicati:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (row) {
            return res.status(409).json({ error: 'Contenuto già presente nella lista' });
        }

        // Se non esiste, esegui l'inserimento
        const insertQuery = `
            INSERT INTO ListaContenuti (IdUtente, IdContenuto)
            VALUES (?, ?);`;

        db.run(insertQuery, [IdUtente, IdContenuto], function (err) {
            if (err) {
                console.error('Errore nell\'aggiunta del contenuto alla lista:', err.message);
                return res.status(500).json({ error: 'Errore nel database' });
            }

            res.status(201).json({ message: 'Contenuto aggiunto alla lista', id: this.lastID });
        });
    });
});


// DELETE -> Rimuovi un contenuto dalla lista
router.delete('/', (req, res) => {
    const { idUtente, idContenuto } = req.body;

    if (!idUtente || !idContenuto) {
        return res.status(400).json({ error: 'idUtente e idContenuto sono obbligatori' });
    }

    const query = `
        DELETE FROM ListaContenuti
        WHERE IdUtente = ? AND IdContenuto = ?;`;

    // Gestione degli errori
    db.run(query, [idUtente, idContenuto], function(err) {
        if (err) {
            console.error('Errore nella rimozione del contenuto dalla lista:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        if (this.changes === 0) {
            return res.status(404).json({ message: 'Contenuto non trovato nella lista' });
        }

        res.json({ message: 'Contenuto rimosso dalla lista' });
    });
});

module.exports = router;