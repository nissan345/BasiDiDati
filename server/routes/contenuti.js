// ROUTE PER I CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database'); 

// GET -> Ottieni tutti i contenuti disponibili
router.get('/', (req, res) =>{
const query = `
    SELECT *
    FROM Contenuti;`;

// Gestione degli errori
db.all(query, [], (err, rows)=>{
    if (err) {
            console.error('Errore nel recupero del contenuto: ', err.message);
            return res.status(500).json({ error: 'Errore nel database' });
        }
        console.log('Contenuti trovate:', rows.length); // Debug
        // Invio della risposta al client
        res.json(rows);
});
});

// GET -> Controllo accesso contenuto per utente
router.get('/:idContenuto/accesso', (req, res) => {
  const { idContenuto } = req.params;
  const { idUtente } = req.query; // ad esempio passa idUtente come query param

  if (!idUtente) {
    return res.status(400).json({ error: 'idUtente è obbligatorio' });
  }

  // Query che prende info su utente e contenuto per verificare accesso
  const query = `
    SELECT u.DataNascita, u.Abbonamento, c.LimiteEta, c.DataUscita
    FROM Utenti u, Contenuti c
    WHERE u.IdUtente = ? AND c.IdContenuto = ?;`;

  db.get(query, [idUtente, idContenuto], (err, row) => {
    if (err) {
      console.error('Errore nel database:', err.message);
      return res.status(500).json({ error: 'Errore nel database' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Utente o contenuto non trovato' });
    }
    
    // Controllo età 
    const oggi = new Date();
    const dataNascita = new Date(row.DataNascita);
    const eta = oggi.getFullYear() - dataNascita.getFullYear();
    const m = oggi.getMonth() - dataNascita.getMonth();
    if (m < 0 || (m === 0 && oggi.getDate() < dataNascita.getDate())) {
        eta--;
    }

    // Controllo data uscita
    const dataUscita = new Date(row.DataUscita); 
    const tempoUscita = (oggi.getFullYear() - dataUscita.getFullYear()) * 12 + (oggi.getMonth() - dataUscita.getMonth());
    const abbonamentoPremium = row.Abbonamento === 1;

    if (!abbonamentoPremium && tempoUscita < 12) {
      return res.status(403).json({ error: 'Utente non abbonato' });
    }

    if (eta < row.LimiteEta) {
      return res.status(403).json({ error: 'Accesso negato: limite età non rispettato' });
    }

    res.json({ message: 'Accesso consentito' });
  });
});

// Get -> Per ottenere un contenuto in base al titolo di un film, data di uscita, casa di produzione o regista
router.get('/search', (req, res)=>{
    const { Titolo, DataUscita, CasaProduzione, Regista } = req.query;

    // Se non viene specificato nessun parametro di ricerca, allora manda un errore
    if (!Titolo && !DataUscita && !CasaProduzione && !Regista) {
        return res.status(400).json({ error: 'Devi specificare almeno un criterio di ricerca' });
    }

    const query = `
        SELECT *
        FROM Contenuti
        WHERE LOWER(Titolo) LIKE '%' || LOWER(?) || '%' COLLATE NOCASE
              OR LOWER(CAST(DataUscita AS TEXT)) LIKE '%' || LOWER(?) || '%'
              OR LOWER(CasaProduzione) LIKE '%' || LOWER(?) || '%' 
              OR LOWER(Regista) LIKE '%' || LOWER(?) || '%';`; 

    db.all(query, [Titolo, DataUscita, CasaProduzione, Regista], (err, rows) => {
        if(err)
            return res.status(500).json({ error: err.message });
        if (rows.length === 0)
            return res.status(404).json({ error: 'Contenuto non trovato' });
        res.status(200).json(rows);
    })
    

})

module.exports = router;