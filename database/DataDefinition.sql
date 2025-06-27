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

-- Tabella Contenuto
CREATE TABLE IF NOT EXISTS Contenuti(
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(20) NOT NULL, 
    Regista VARCHAR(20) NOT NULL, 
    Accesso BOOLEAN DEFAULT 0, 
    LimiteEta INTEGER DEFAULT 0, 
)

-- Tabella Film 
CREATE TABLE IF NOT EXISTS Film (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Durata INTEGER NOT NULL,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Serie TV
CREATE TABLE IF NOT EXISTS SerieTV (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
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
    FOREIGN KEY (IdContenuto, IdNumStagione) REFERENCES SerieTV(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Visualizzazione 
CREATE TABLE IF NOT EXISTS VisualizzazioneEpisodi (
    IdUtente VARCHAR(20) NOT NULL UNIQUE, 
    IdContenuto INTEGER NOT NULL, 
    IdNumStagione INTEGER NOT NULL,
    IdNumEpisodi INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE,
    TempoVisualizzazione INTEGER NOT NULL,  
    Completato INTEGER DEFAULT 0,                                           
    -- Ragionare sul fatto che è ridondante o meno
    PRIMARY KEY (IdContenuto, IdUtente, IdNumStagione, IdNumEpisodi),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto, IdNumStagione, IdNumEpisodi) REFERENCES SerieTV(IdContenuto, IdNumStagione, IdNumEpisodi) ON DELETE CASCADE
); 

-- Tabella Visualizzazioni Film
CREATE TABLE IF NOT EXISTS VisualizzazioneFilm (
    IdUtente VARCHAR(20) NOT NULL UNIQUE, 
    IdContenuto INTEGER NOT NULL,
    DataVisualizzazione DATE DEFAULT CURRENT_DATE,
    TempoVisualizzazione INTEGER NOT NULL,  
    Completato INTEGER DEFAULT 0,                                           
    -- Ragionare sul fatto che è ridondante o meno
    PRIMARY KEY (IdContenuto, IdUtente),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Film(IdContenuto) ON DELETE CASCADE
); 

-- Tabella Lista Contenuti
CREATE TABLE IF NOT EXIST ListaContenuti(
    IdUtente VARCHAR(20) NOT NULL UNIQUE,
    IdContenuto INTEGER NOT NULL,
    DataAggiuntaLista DATE DEFAULT CURRENT_DATE,
    PRIMARY KEY (IdUtente, IdContenuto),
    FOREIGN KEY (IdUtente) REFERENCES Utenti(IdUtente) ON DELETE CASCADE,
    FOREIGN KEY (IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE

);

-- Tabella Attori
CREATE TABLE IF NOT EXISTS Attori(
    IdContenuto INTEGER NOT NULL,
    IdAttore VARCHAR(20) NOT NULL UNIQUE,
    NomeAttore VARCHAR(20) NOT NULL, 
    CognomeAttore VARCHAR(20) NOT NULL,
    PRIMARY KEY(IdContenuto, IdAttore),
    FOREIGN KEY(IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE
);

-- Tabella Genere
CREATE TABLE IF NOT EXISTS Attori(
    IdContenuto INTEGER NOT NULL,
    IdGenere VARCHAR(20) NOT NULL UNIQUE,
    NomeGenere VARCHAR(20) NOT NULL,
    PRIMARY KEY(IdContenuto, IdGenere),
    FOREIGN KEY(IdContenuto) REFERENCES Contenuti(IdContenuto) ON DELETE CASCADE

);
-- DATABASE 

-- Tabella Utenti
CREATE TABLE IF NOT EXISTS Utenti (
    IdUtente VARCHAR(50) PRIMARY KEY, 
    Nome VARCHAR(50) NOT NULL, 
    Cognome VARCHAR(50) NOT NULL, 
    DataNascita DATE NOT NULL, 
    DataIscrizione DATE DEFAULT CURRENT_DATE, 
    Abbonamento BOOLEAN DEFAULT 0
);

-- Tabella Contenuti
CREATE TABLE IF NOT EXISTS Contenuti (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(50) NOT NULL, 
    Regista VARCHAR(50) NOT NULL,  
    LimiteEta INTEGER DEFAULT 0, 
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
    PRIMARY KEY (IdContenuto, IdAttore),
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