-- DATABASE 
DROP TABLE IF EXISTS Utenti;
DROP TABLE IF EXISTS Contenuti;
DROP TABLE IF EXISTS AttoriContenuti;
-- Tabella Utenti
CREATE TABLE IF NOT EXISTS Utenti (
    IdUtente VARCHAR(50) PRIMARY KEY, 
    Nome VARCHAR(50) NOT NULL, 
    Cognome VARCHAR(50) NOT NULL, 
    DataNascita DATE NOT NULL, 
    DataIscrizione DATE DEFAULT CURRENT_DATE, 
    Abbonamento INTEGER DEFAULT 0,
    Password VARCHAR(255) NOT NULL
);

-- Tabella Contenuti
CREATE TABLE IF NOT EXISTS Contenuti (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(50) NOT NULL, 
    Regista VARCHAR(50) NOT NULL,  
    LimiteEta INTEGER DEFAULT 0, 
    Tipo VARCHAR(10),
    CHECK(LimiteEta >= 0)
); 

-- Tabella Film 
CREATE TABLE IF NOT EXISTS Film (
    IdContenuto INTEGER PRIMARY KEY,
    Durata INTEGER NOT NULL, 
    CHECK (Durata >= 0),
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
    IdStagione INTEGER NOT NULL,
    NumEpisodi INTEGER NOT NULL, 
    PRIMARY KEY (IdContenuto, IdStagione),
    FOREIGN KEY (IdContenuto) REFERENCES SerieTV(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Episodi 
CREATE TABLE IF NOT EXISTS Episodi (
    IdContenuto INTEGER NOT NULL, 
    IdStagione INTEGER NOT NULL,
    IdEpisodio INTEGER NOT NULL,
    Durata INTEGER NOT NULL,  
    CHECK (Durata >= 0),
    PRIMARY KEY (IdContenuto, IdStagione, IdEpisodio),
    FOREIGN KEY (IdContenuto, IdStagione) REFERENCES Stagioni(IdContenuto, IdStagione) ON DELETE CASCADE
); 

-- Tabella Visualizzazione Film
CREATE TABLE IF NOT EXISTS VisualizzazioneFilm (
    IdUtente VARCHAR(50) NOT NULL, 
    IdContenuto INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE, 
    TempoVisualizzazione INTEGER NOT NULL, 
    CHECK (TempoVisualizzazione >= 0),                                                 
    PRIMARY KEY (IdUtente, IdContenuto),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Film(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Visualizzazione Episodi
CREATE TABLE IF NOT EXISTS VisualizzazioneEpisodi(
    IdUtente VARCHAR(50) NOT NULL, 
    IdContenuto INTEGER NOT NULL,
    IdStagione INTEGER NOT NULL,
    IdEpisodio INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE, 
    TempoVisualizzazione INTEGER NOT NULL, 
    CHECK (TempoVisualizzazione >= 0),                                                 
    PRIMARY KEY (IdUtente, IdContenuto, IdStagione, IdEpisodio),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto, IdStagione, IdEpisodio) REFERENCES Episodi(IdContenuto, IdStagione, IdEpisodio) ON DELETE CASCADE
); 

-- Tabella Lista Contenuti 
CREATE TABLE IF NOT EXISTS ListaContenuti(
    IdUtente VARCHAR(50) NOT NULL,
    IdContenuto INTEGER NOT NULL, 
    DataAggiuntaLista DATE DEFAULT CURRENT_DATE, 
    PRIMARY KEY (IdUtente, IdContenuto),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
);

-- Tabella Attori 
CREATE TABLE IF NOT EXISTS Attori (
    IdAttore INTEGER PRIMARY KEY AUTOINCREMENT,
    NomeAttore VARCHAR(50) NOT NULL,
    CognomeAttore Varchar(50) NOT NULL
);

-- Tabella Attori Contenuti
CREATE TABLE IF NOT EXISTS AttoriContenuti(
    IdAttore INTEGER NOT NULL,
    IdContenuto INTEGER NOT NULL,  
    PRIMARY KEY (IdAttore, IdContenuto),
    FOREIGN KEY (IdAttore) REFERENCES Attori(IdAttore) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
);

-- Tabella Generi 
CREATE TABLE IF NOT EXISTS Generi(
    IdGenere INTEGER PRIMARY KEY AUTOINCREMENT,
    NomeGenere VARCHAR(50) NOT NULL
); 

-- Tabella Generi Contenuti
CREATE TABLE IF NOT EXISTS GeneriContenuti(
    IdGenere INTEGER NOT NULL,
    IdContenuto INTEGER NOT NULL, 
    PRIMARY KEY (IdGenere, IdContenuto),
    FOREIGN KEY (IdGenere) REFERENCES Generi(IdGenere) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
); 