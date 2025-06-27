-- PULIZIA DATI DATABASE 

-- Disabilitazione vincoli FOREIGN KEY 
PRAGMA foreign_keys = OFF; 

-- Cancellazoione dati delle tabelle 
DELETE FROM Film; 
DELETE FROM SerieTV;
DELETE FROM Stagioni;
DELETE FROM Episodi; 
DELETE FROM VisualizzazioneFilm; 
DELETE FROM VisualizzazioneEpisodi;  
DELETE FROM ListaContenuti;  
DELETE FROM AttoriContenuti;   
DELETE FROM GeneriContenuti; 

DELETE FROM Utenti; 
DELETE FROM Contenuti;
DELETE FROM Attori;
DELETE FROM Generi;


-- Reset Id AUTOINCREMENT delle varie tabelle 
DELETE FROM sqlite_sequence WHERE name='Contenuti';
DELETE FROM sqlite_sequence WHERE name='Attori';
DELETE FROM sqlite_sequence WHERE name='Generi';

-- Verifica che tutte le tabelle siano vuote 
SELECT 'Utenti' as tabella, COUNT(*) as record_rimanenti FROM Utenti
UNION ALL
SELECT 'Contenuti' as tabella, COUNT(*) as record_rimanenti FROM Contenuti
UNION ALL
SELECT 'Film' as tabella, COUNT(*) as record_rimanenti FROM Film
UNION ALL
SELECT 'SerieTV' as tabella, COUNT(*) as record_rimanenti FROM SerieTV
UNION ALL
SELECT 'Stagioni' as tabella, COUNT(*) as record_rimanenti FROM Stagioni
UNION ALL
SELECT 'Episodi' as tabella, COUNT(*) as record_rimanenti FROM Episodi
UNION ALL
SELECT 'VisualizzazioneFilm' as tabella, COUNT(*) as record_rimanenti FROM VisualizzazioneFilm
UNION ALL
SELECT 'VisualizzazioneEpisodi' as tabella, COUNT(*) as record_rimanenti FROM VisualizzazioneEpisodi
UNION ALL
SELECT 'ListaContenuti' as tabella, COUNT(*) as record_rimanenti FROM ListaContenuti
UNION ALL
SELECT 'Attori' as tabella, COUNT(*) as record_rimanenti FROM Attori
UNION ALL
SELECT 'AttoriContenuti' as tabella, COUNT(*) as record_rimanenti FROM AttoriContenuti
UNION ALL
SELECT 'Generi' as tabella, COUNT(*) as record_rimanenti FROM Generi
UNION ALL 
SELECT 'GeneriContenuti' as tabella, COUNT(*) as record_rimanenti FROM GeneriContenuti;

-- Messaggio di conferma
SELECT 'Database pulito con successo!' as messaggio;

-- Riabilitazione delle FOREIGN KEY
PRAGMA foreign_keys = ON;