// ROUTE PER LA VISUALIZZAZIONE DEGLI EPISODI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database');

// GET -> Restituisce lo stato della visualizzazione se presente
router.get('/:IdUtente/:IdContenuto/:IdStagione/:IdEpisodio', (req, res)=>{
    const {IdUtente, IdContenuto, IdStagione, IdEpisodio} = req.params;
    const query = `
    SELECT *
    FROM visualizzazioneEpisodi
    WHERE IdUtente = ? AND IdContenuto = ? AND IdStagione = ? AND IdEpisodio = ? AND TempoVisualizzazione > 0`;
    // Gestione degli errori
    db.get(query, [IdUtente, IdContenuto, IdStagione, IdEpisodio], (err, row)=>{
        if(err){
            console.error('Errore nel recupero dello stato di visualizzazione: ', err.message);
            return res.status(500).json({ error: 'Errore nel database'});
        }
        if(!row){
            return res.status(404).json({error: 'Visualizzazione episodio non trovata'});
        }

        console.log('Visualizzazione episodio:', row)
        res.json(row);
    })
});

// POST -> Crea una nuova visualizzazione
router.post('/', (req, res)=>{
    const {IdUtente, IdContenuto, IdStagione, IdEpisodio, TempoVisualizzazione} = req.body;

    // Controllo che ci sono tutti i parametri necessari per l'inserimento
    if (!IdUtente || !IdContenuto || !IdStagione || !IdEpisodio) {
    return res.status(400).json({ error: 'Parametri mancanti o non validi' });
  }

    // Query per inserire il tempo di visualizzazione
    const insertQuery = 
      `INSERT INTO visualizzazioneEpisodi
      (IdUtente, IdContenuto, IdStagione, IdEpisodio,TempoVisualizzazione)
      VALUES (?, ?, ?, ?, ?)`; 
    

  db.run(insertQuery, [IdUtente, IdContenuto, IdStagione, IdEpisodio, TempoVisualizzazione], (err, result) => {
  if (err) {
    console.error('Errore nel Database:', err);
    return res.status(500).json({ error: 'Errore interno del server' });
  }

  // Se tutto ok:
  res.status(201).json({ message: 'Visualizzazione salvata!'});
});
});

// PUT -> Aggiorna il tempo, il completamento e l'ultima visualizzazione
router.put('/:IdUtente/:IdContenuto/:IdStagione/:IdEpisodio', (req, res)=>{
    const {IdUtente, IdContenuto, IdStagione, IdEpisodio} = req.params;
    const {TempoVisualizzazione} = req.body;
    const updateQuery = 
      `UPDATE visualizzazioneEpisodi
      SET TempoVisualizzazione = ?
      WHERE IdUtente = ? 
      AND IdContenuto = ?
      AND IdStagione = ?
      AND IdEpisodio = ?`; 

    // Adesso bisogna controllare se la visualizzazione dell'episodio corrente è stata completata o meno
  const checkVisual = 
    `SELECT V.TempoVisualizzazione, E.Durata
    FROM visualizzazioneEpisodi
      V
    JOIN Episodi E ON 
        V.IdContenuto = E.IdContenuto
        AND V.IdStagione = E.IdStagione
        AND V.IdEpisodio = E.IdEpisodio
    WHERE V.IdUtente = ?
          AND V.IdContenuto = ?
          AND V.IdStagione = ?
          AND V.IdEpisodio = ?;`; 

    db.run(updateQuery,[TempoVisualizzazione, IdUtente, IdContenuto, IdStagione, IdEpisodio],function(err) {
      if (err) {
        console.error('Errore nel database:', err.message);
        return res.status(500).json({ error: 'Errore interno' });
      }

      // this.changes indica quante righe sono state modificate
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Visualizzazione non trovata' });
      }
      db.get(checkVisual, [IdUtente, IdContenuto, IdStagione, IdEpisodio], (err, row) => {
        if (err) {
            console.error('Errore nel recupero del tempo di visualizzazione: ', err.message);
            return res.status(500).json({error: 'Errore nel database'});
        } 
        if (!row) {
            return res.status(404).json({ error: 'Tempo Visualizzazione non trovato'});
        }
            // Controllo completamento
            const completato =  row.TempoVisualizzazione >= row.Durata; 
            // episodio completato
            res.json({
                message: 'Tempo visualizzazione aggiornato!',
                completato: completato,
                tempoVisualizzazione: row.TempoVisualizzazione,
                durata: row.Durata
            })
            
        });
      
    });
 
});

// GET-> Restituisce tutte le visualizzazioni dei vari episodi di un utente 
router.get('/utente/:IdUtente', (req, res) => {
    const IdUtente = req.params.IdUtente;
    const query = `
      SELECT VE.*, E.Durata, C.Titolo
      FROM visualizzazioneEpisodi VE
      JOIN Episodi E ON 
          VE.IdContenuto = E.IdContenuto AND
          VE.IdStagione = E.IdStagione AND
          VE.IdEpisodio = E.IdEpisodio
      JOIN Contenuti C ON VE.IdContenuto = C.IdContenuto
      WHERE VE.IdUtente = ?;`;

    db.all(query, [IdUtente], (err, rows) => {
        if (err) {
            console.error('Errore nel recupero delle visualizzazioni:', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }

        // Arricchisci i dati con lo stato di completamento
        const results = rows.map(row => ({
            ...row,
            Completato: row.TempoVisualizzazione >= row.Durata,
            Percentuale: Math.min(Math.round((row.TempoVisualizzazione / row.Durata) * 100), 100)
        }));

        res.json(results);
    });
});

module.exports = router;   
