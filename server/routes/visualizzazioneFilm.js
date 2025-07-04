// ROUTE PER LA VISUALIZZAZIONE DEI FILM

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

// GET -> Restituisce lo stato della visualizzazione se presente
router.get('/:IdUtente/:IdContenuto', (req, res)=>{
    const {IdUtente, IdContenuto} = req.params;
    const query = `
    SELECT *
    FROM visualizzazioneFilm
    WHERE IdUtente = ? AND IdContenuto = ?  AND TempoVisualizzazione > 0`
    // Gestione degli errori
    db.get(query, [IdUtente, IdContenuto], (err, row)=>{
        if(err){
            console.error('Errore nel recupero dello stato di visualizzazione: ', err.message);
            return res.status(500).json({ error: 'Errore nel database'});
        }
        if(!row){
            return res.status(404).json({error: 'Visualizzazione film non trovata'});
        }

        console.log('Visualizzazione film:', row)
        res.json(row);
    })
});

// POST -> Crea una nuova visualizzazione
router.post('/salva', (req, res)=>{
    const {IdUtente, IdContenuto} = req.body;

    // Controllo che ci sono tutti i parametri necessari per l'inserimento
    if (!IdUtente || !IdContenuto) {
    return res.status(400).json({ error: 'Parametri mancanti o non validi' });
  }

    // Query per inserire il tempo di visualizzazione
    const insertQuery = `INSERT INTO visualizzazioneFilm
                          (IdUtente, IdContenuto, TempoVisualizzazione)
                          VALUES (?, ?, ?)`; 
    

  db.run(insertQuery, [IdUtente, IdContenuto, 0], (err, result) => {
  if (err) {
    console.error('Errore nel Database:', err);
    return res.status(500).json({ error: 'Errore interno del server' });
  }

  // Se tutto ok:
  res.status(201).json({ message: 'Visualizzazione salvata!'});
});
});

// PUT -> Aggiorna il tempo, il completamento e l'ultima visualizzazione
router.put('/:IdUtente/:IdContenuto', (req, res)=>{
    const {IdUtente, IdContenuto} = req.params;
    const {TempoVisualizzazione} = req.body;
    const updateQuery = `UPDATE visualizzazioneFilm
                   SET TempoVisualizzazione = ?
                   WHERE IdUtente = ? 
                   AND IdContenuto = ?`; 

    // Adesso bisogna controllare se la visualizzazione dell'film corrente è stata completata o meno
  const checkVisual = 
    `SELECT V.TempoVisualizzazione, E.Durata
    FROM visualizzazioneFilm V
    JOIN Film F ON 
        V.IdContenuto = F.IdContenuto
    WHERE V.IdUtente = ?
        AND V.IdContenuto = ?`; 

    db.run(updateQuery,[TempoVisualizzazione, IdUtente, IdContenuto],function(err) {
      if (err) {
        console.error('Errore nel database:', err.message);
        return res.status(500).json({ error: 'Errore interno' });
      }

      // this.changes indica quante righe sono state modificate
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Visualizzazione non trovata' });
      }
      db.get(checkVisual, [IdUtente, IdContenuto], (err, row) => {
        if (err) {
            console.error('Errore nel recupero del tempo di visualizzazione: ', err.message);
            return res.status(500).json({error: 'Errore nel database'});
        } 
        if (!row) {
            return res.status(404).json({ error: 'Tempo Visualizzazione non trovato'});
        }
            // Controllo completamento
            const completato =  row.TempoVisualizzazione >= row.Durata; 
            // film completato
            res.json({
                message: 'Tempo visualizzazione aggiornato!',
                completato: completato,
                tempoVisualizzazione: row.TempoVisualizzazione,
                durata: row.Durata
            })
            
        });
      
    });
  
});

router.get('/utente/:IdUtente', (req, res) => {
    const { IdUtente } = req.params;
    
    const query = 
      `SELECT VF.IdContenuto, C.Titolo, VF.TempoVisualizzazione, F.Durata,
              ROUND((VF.TempoVisualizzazione * 100.0) / F.Durata, 2) AS PercentualeCompletamento
        FROM visualizzazioneFilm VF
        JOIN Film F ON VF.IdContenuto = F.IdContenuto
        JOIN Contenuti C ON C.IdContenuto = F.IdContenuto
        WHERE VF.IdUtente = ?
              AND VF.TempoVisualizzazione > 0
              AND VF.TempoVisualizzazione < F.Durata;`;

    db.all(query, [IdUtente], (err, rows) => {
        if (err) {
            console.error('Errore nel recupero dei film in visione:', err.message);
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        res.json(rows.map(row => ({
            ...row,
            PercentualeCompletamento: parseFloat(row.PercentualeCompletamento),
            Tipo: 'Film'
        })));
    });
});

module.exports = router;  
