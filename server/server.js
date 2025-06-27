// CONFIGURAZIONE SERVER

// Importazione moduli
const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const util = require('util');

const app = express();
const port = 3000;                            // Configurazione porta fissa
  

// Inizializzazione connessione al DB
const db = new sqlite3.Database('../database/database.sqlite', (err) =>{
    if(err){
        console.error('Errore di connessione al database:', err.message);
    }else{
        console.log('Connesso al Database');
    }
});
const dbAll = util.promisify(db.all).bind(db);   
// Middleware per servire i fil statici
app.use(express.static(path.join(__dirname, './client')));

// Middleware per ricevere e interpretare i dati dai client
app.use(cors());                                 // Per le richieste da altri domini
app.use(express.json());                         // Per le richieste JSON
app.use(express.urlencoded({extended : true}));  // Per i dati HTML

// Route per la pagina principale dell'index
app.get('/', (req,res)=>{
    res.sendFile(path.join(__dirname, './client/index.html'));
});

// Verifica della connessione al database
app.get('/api/test-db', async (req,res) => {
    try{
        const rows = await dbAll('SELECT 1 as test');                            // Ping alla connessione
        res.json({ message: 'Database connesso!', data: rows });
    } catch(error) {
        res.status(500).json({ error:'Errore connessione database: '+ error.message }); // Se c'è un errore restituisce errore 500
    }
});

// Avvio del server
app.listen(port, () => {
    console.log('Server in ascolto sulla porta 3000');
});

// Esportazione dell'oggetto app per gli altri file
module.exports = app;