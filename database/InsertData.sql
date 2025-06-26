-- Inserimento dati all'interno del database 

-- Inserimento Utenti 
INSERT INTO Utenti (IdUtente, Nome, Cognome, DataNascita, DataIscrizione, Abbonamento)
('Marta', 'Rossi', '2001-01-12', '2025-26-06', '1'),
('Federico', 'Verdi', '1990-05-16', '2024-11-07', '0'),
('Marco', 'Ciceroni', '2004-03-23', '2005-03-08', '0'),
('Sara', 'Verani', '1998-10-22', '2023-07-28', '1'); 

-- Inserimento Contenuti 
INSERT INTO Contenuti (Titolo, DataUscita, CasaProduzione, Regista, Accesso, LimiteEta)
(),
(),
(),
(); 

-- Inserimento Film 
INSERT INTO Film (IdContenuto, Durata)
(),
(),
(),
(); 

-- Inserimento Serie TV 
INSERT INTO SerieTV (IdContenuto, NumStagioni)
(),
(),
(),
(); 

-- Inserimento Stagioni
INSERT INTO Stagioni (IdContenuto, IdStagione, NumEpisodi)
(),
(),
(),
(); 

-- Inserimento Episodi 
INSERT INTO Episodi (IdContenuto, IdStagione, IdEpisodio, Durata)
(),
(),
(),
(); 

-- Inserimento Attori 
INSERT INTO Attori (IdAttore, IdContenuto, NomeAttore, CognomeAttore)
(),
(),
(),
(); 

-- Inserimento Generi 
INSERT INTO Generi (IdGenere, IdContenuto, NomeGenere)
(),
(),
(),
(); 
