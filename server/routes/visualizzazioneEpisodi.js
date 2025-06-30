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
    FROM VisualizzazioneEpisodi
    WHERE IdUtente = ? AND IdContenuto = ? AND IdStagione = ? AND IdEpisodio = ? AND TempoVisualizzazione > 0`
    // Gestione degli errori
    db.get(query, [IdUtente, IdContenuto, IdStagione, IdEpisodio], (err, row)=>{
        if(err){
            console.error('Errore nel recupero dello stato di visualizzazione: ', err.message);
            return res.status(500).json({ error: 'Errore nel database'});
        }
        if(!row){
            return res.status(404).json({error: 'Visualizzazione episodio non troavata'});
        }

        console.log('Visualizzazione episodio:', row)
        res.json(row);
    })
});

// POST -> Crea una nuova visualizzazione
router.post('/', (req, res)=>{
    const {IdUtente, IdContenuto, IdStagione, IdEpisodio, TempoVisualizzazione} = req.body;

    // Controllo che ci sono tutti i parametri necessari per l'inserimento
    if (!IdUtente || !IdContenuto || !IdStagione || !IdEpisodio || TempoVisualizzazione == null) {
    return res.status(400).json({ error: 'Parametri mancanti o non validi' });
  }

    // Query per inserire il tempo di visualizzazione
    const Insertquery = `INSERT INTO VisualizzazioneEpisodi
    (IdUtente, IdContenuto, IdStagione, IdEpisodio,TempoVisualizzazione)
    VALUES (?, ?, ?, ?, ?)
    `
    

  db.run(Insertquery, [IdUtente, IdContenuto, IdStagione, IdEpisodio, TempoVisualizzazione], (err, result) => {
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
    const updateQuery = `UPDATE VisualizzazioneEpisodi
                   SET TempoVisualizzazione = ?
                   WHERE IdUtente = ? 
                   AND IdContenuto = ?
                   AND IdStagione = ?
                   AND IdEpisodio = ?`

    // Adesso bisogna controllare se la visualizzazione dell'episodio corrente è stata completata o meno
  const checkVisual = `SELECT V.TempoVisualizzazione, E.Durata
                        FROM VisualizzazioneEpisodi V
                        JOIN Episodi E ON 
                            V.IdContenuto = E.IdContenuto
                            AND V.IdStagione = E.IdStagione
                            AND V.IdEpisodio = E.IdEpisodio
                        WHERE V.IdUtente = ?
                            AND V.IdContenuto = ?
                            AND V.IdStagione = ?
                            AND V.IdEpisodio = ?`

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
            return res.status(404).json({ error: 'Tempo Visualizzazione non torvato'});
        }
            // Controllo completamento
            const completato =  row.TempoVisualizzazione >= row.Durata; 
            // episodio completato
            res.json({
                message: 'Tempo visualizzazione aggiornato!',
                completato: completato
            })
            
        });
      
});

module.exports = router;    
});

