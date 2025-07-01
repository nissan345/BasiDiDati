// CONFIGURAZIONE DEL DATABASE

// Importazione di moduli
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Creazione del percorso del file database
const dbPath = path.join(__dirname, '../database/database.sqlite');

// Connessione al database
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) console.error('Errore apertura DB: ', err.message);
    else console.log('Database SQLite connesso!');
});

// ---------- FUNZIONI ----------

// Verifica della connessione
function testConnessione() {
    db.get('SELECT 1 as result', [], (err, row) => {
        if(err) console.error('Errore test connessione: ', err.message);
        else console.log('Test connessione OK: ', row);
    });
}

// Esecuzione query: SELECT
function query(sql, params, callback) {
    db.all(sql, params || [], (err, rows) => {
        if(err){
            console.error('Errore query: ', err.message);
            return callback(err);
        }
        callback(null, rows);
    })
}

// Esecuzione query: INSERT/UPDATE/DELETE
function run(sql, params, callback) {
    db.run(sql, params || [], function (err) {
        if (err) {
            console.error('Errore run: ', err.message);
            return callback(err);
        }
        callback(null, { lastID: this.lastID, changes: this.changes });
    });
}

testConnessione();

module.exports = {
    db,
    query,
    run
};