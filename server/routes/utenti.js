// ROOUTE PER GLI UTENTI

// Importazione di moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

// POST -> Registrazione
router.post('/registrazione', (req, res) =>{
    const{ IdUtente, Password, Nome, Cognome, DataNascita, Abbonamento} = req.body;
    if(!IdUtente || !Password || !Nome || !Cognome || !DataNascita) {
        return res.status(400).json({ error: 'Inserisci i campi obbligatori' });
    }
    // Controllo sull'inserimento della data di nascita
        const dataNascitaRegex = /^\d{4}-\d{2}-\d{2}$/;
        if (!dataNascitaRegex.test(DataNascita)) {
            return res.status(400).json({ error: 'La data di nascita deve essere nel formato YYYY-MM-DD' });
        }
    // Verifica lo stato dell'abbonamento
    const abbonamentoVal = Abbonamento ? 1 : 0;

    // Verifica che l'utente esiste già
    const controllo = 'SELECT * FROM Utenti WHERE IdUtente = ?';

    db.get(controllo, [IdUtente], (err, row)=>{
        if (err) return res.status(500).json({ error: 'Errore nel Database' });

        if (row) return res.status(409).json({ error: 'IdUtente già registrato' });

        

        // Altrimenti inserisce il nuovo utente
        const inserisciUtente = 'INSERT INTO Utenti (IdUtente, Password, Nome, Cognome, DataNascita, Abbonamento) VALUES (?, ?, ?, ?, ?, ?)';
        db.run(inserisciUtente, [IdUtente, Password, Nome, Cognome, DataNascita, abbonamentoVal], function (err) {
            if (err)
                return res.status(500).json({ error: 'Errore durante la registrazione' });

            // Invio della risposta al client
            res.status(201).json({ message: 'Utente registrato', id: this.lastID });
        });
    });   
});

// POST -> Login
router.post('/login', (req, res)=>{
    const {IdUtente, Password} = req.body;

    if(!IdUtente || !Password){
        return res.status(400).json({error: 'Inserisci i campi obbligatori' });
    }
    const loginUtente = 'SELECT * FROM Utenti WHERE IdUtente = ? AND Password = ?';

    // Gestione degli errori
    db.get(loginUtente, [IdUtente, Password], (err, row) => {
        if (err)
            return res.status(500).json({ error: 'Errore nel database' });
        if (!row)
            return res.status(401).json({ error: 'Credenziali non valide' });

        // Invio della risposta al client
        res.json({ message: 'Login riuscito', utente: row });
    });
});
// Esportazione del modulo
module.exports = router;