-- DATABASE 

-- Tabella Utente 
CREATE TABLE IF NOT EXISTS Utente (
    IdUtente VARCHAR(20) PRIMARY KEY NOT NULL UNIQUE, 
    Nome VARCHAR(20) NOT NULL, 
    Cognome VARCHAR(20) NOT NULL, 
    DataNascita DATE NOT NULL, 
    DataIscrizione DATE DEFAULT CURRENT_DATE, 
    Abbonamento BOOLEAN DEFAULT 0
);

-- Tabella Contenuti
CREATE TABLE IF NOT EXISTS Contenuti (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(20) NOT NULL, 
    Regista VARCHAR(20) NOT NULL, 
    Accesso BOOLEAN DEFAULT 0, 
    LimiteEta INTEGER DEFAULT 0, 
); 

-- Tabella Film 
CREATE TABLE IF NOT EXISTS Film (
    IdContenuto INTEGER PRIMARY KEY,
    Durata INTEGER NOT NULL, 
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Serie TV
CREATE TABLE IF NOT EXISTS SerieTV (
    IdContenuto INTEGER PRIMARY KEY,
    NumStagioni INTEGER NOT NULL,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Stagioni
CREATE TABLE IF NOT EXISTS Stagioni (
    IdContenuto INTEGER NOT NULL, 
    IdNumStagione INTEGER NOT NULL,
    NumEpisodi INTEGER NOT NULL, 
    PRIMARY KEY (IdContenuto, IdNumStagione),
    FOREIGN KEY (IdContenuto) REFERENCES SerieTV(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Episodi 
CREATE TABLE IF NOT EXISTS Episodi (
    IdContenuto INTEGER NOT NULL, 
    IdNumStagione INTEGER NOT NULL,
    IdNumEpisodi INTEGER NOT NULL,
    Durata INTEGER NOT NULL,  
    PRIMARY KEY (IdContenuto, IdNumStagione, IdNumEpisodi),
    FOREIGN KEY (IdContenuto, IdNumStagione) REFERENCES Stagioni(IdContenuto, IdNumStagione) ON DELETE CASCADE,
); 

-- Tabella Visualizzazione Film
CREATE TABLE IF NOT EXISTS VisualizzazioneFilm (
    IdUtente VARCHAR(20) NOT NULL UNIQUE, 
    IdContenuto INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE, 
    TempoVisualizzazione INTEGER NOT NULL,
    -- Capire se effettivamente questo valore ci serve oppure possiamo ricavare se un film o una serie è stata completata tramite durata e tempo visualizzazione
    Completato INTEGER DEFAULT 0,                                                   
    PRIMARY KEY (IdUtente, IdContenuto),
    FOREIGN KEY (IdUtente) REFERENCES Utente(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Film(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Visualizzazione Episodi
CREATE TABLE IF NOT EXISTS VisualizzazioneEpisodi(
    IdUtente VARCHAR(20) NOT NULL UNIQUE, 
    IdContenuto INTEGER NOT NULL,
    IdNumStagioni INTEGER NOT NULL,
    IdNumEpisodi INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE, 
    TempoVisualizzazione INTEGER NOT NULL,
    -- Capire se effettivamente questo valore ci serve oppure possiamo ricavare se un film o una serie è stata completata tramite durata e tempo visualizzazione
    Completato INTEGER DEFAULT 0,                                                   
    PRIMARY KEY (IdUtente, IdContenuto, IdNumStagione, IdNumEpisodi),
    FOREIGN KEY (IdUtente) REFERENCES Utente(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto, IdNumStagione, IdNumEpisodi) REFERENCES Episodi(IdContenuto, IdNumStagione, IdNumEpisodi) ON DELETE CASCADE
); 

-- Tabella Lista Contenuti 
CREATE TABLE IF NOT EXISTS ListaContenuti(
    IdUtente VARCHAR(20) NOT NULL UNIQUE,
    IdContenuto INTEGER NOT NULL, 
    DataAggiuntaLista DATE DEFAULT CURRENT_DATE, 
    PRIMARY KEY (IdUtente, IdContenuto),
    FOREIGN KEY (IdUtente) REFERENCES Utente(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
)

-- Tabella Attori 
CREATE TABLE IF NOT EXISTS Attori(
    IdAttore VARCHAR(20) NOT NULL UNIQUE,
    IdContenuto INTEGER NOT NULL, 
    NomeAttore VARCHAR(20) NOT NULL,
    CognomeAttore Varchar(20) NOT NULL,  
    PRIMARY KEY (IdContenuto, IdAttore),
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
)

-- Tabella Generi 
CREATE TABLE IF NOT EXISTS Generi(
    IdGenere VARCHAR(20) NOT NULL UNIQUE,
    IdContenuto INTEGER NOT NULL, 
    NomeGenere VARCHAR(20) NOT NULL,
    PRIMARY KEY (IdContenuto, IdGenere),
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
)