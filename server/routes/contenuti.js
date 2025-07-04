// ROUTE PER I CONTENUTI

// Importazione dei moduli
const express = require('express');
const router = express.Router();
const { db } = require('../database'); 

// GET-> Verifica accesso ai contenuti
router.get('/:idContenuto/accesso', (req, res) => {
  const { idContenuto } = req.params;
  const { idUtente } = req.query;

  if (!idUtente) {
    return res.status(400).json({ error: 'idUtente è obbligatorio' });
  }

  const query = 
    `SELECT U.DataNascita, U.Abbonamento, C.LimiteEta, C.DataUscita
    FROM Utenti U, Contenuti C
    WHERE U.IdUtente = ? AND C.IdContenuto = ?;`;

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
    let eta = oggi.getFullYear() - dataNascita.getFullYear();  
    const m = oggi.getMonth() - dataNascita.getMonth();
    if (m < 0 || (m === 0 && oggi.getDate() < dataNascita.getDate())) {
        eta--;
    }

    // Controllo data uscita
    const dataUscita = new Date(row.DataUscita); 
    const tempoUscita = (oggi.getFullYear() - dataUscita.getFullYear()) * 12 + 
                        (oggi.getMonth() - dataUscita.getMonth());
    const abbonamentoPremium = row.Abbonamento === 1;

    if (!abbonamentoPremium && tempoUscita < 12) {
        return res.status(403).json({ 
            error: 'SUBSCRIPTION_REQUIRED',
            message: 'Contenuto disponibile solo per abbonati premium' 
        });
    } 
    
    if (eta < row.LimiteEta) {
        return res.status(403).json({ 
            error: 'AGE_RESTRICTION',
            message: `Limite di età: +${row.LimiteEta} anni` 
        });
    }
    
    // Aggiunto caso di accesso consentito
    res.json({ message: 'Accesso consentito' });
  });
}); 


// Get -> Per ottenere un contenuto in base al titolo di un contenuto
router.get('/search', (req, res)=>{
    const { Titolo } = req.query;

    // Se non viene specificato nessun parametro di ricerca, allora manda un errore
    if (!Titolo) {
        return res.status(400).json({ error: 'Devi specificare almeno un criterio di ricerca' });
    }

    const query = `
        SELECT *
        FROM Contenuti
        WHERE LOWER(Titolo) LIKE '%' || LOWER(?) || '%' COLLATE NOCASE`; 

    db.all(query, [Titolo], (err, rows) => {
        if(err)
            return res.status(500).json({ error: err.message });
        if (rows.length === 0)
            return res.status(404).json({ error: 'Contenuto non trovato' });
        res.status(200).json(rows);
    })
    

})

module.exports = router;