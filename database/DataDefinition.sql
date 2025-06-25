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

-- Tabella Film 
CREATE TABLE IF NOT EXISTS Film (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(20) NOT NULL, 
    Regista VARCHAR(20) NOT NULL, 
    Accesso BOOLEAN DEFAULT 0, 
    LimiteEta INTEGER DEFAULT 0, 
    Durata INTEGER NOT NULL
); 

-- Tabella Serie TV
CREATE TABLE IF NOT EXISTS SerieTV (
    IdContenuto INTEGER PRIMARY KEY AUTOINCREMENT, 
    Titolo VARCHAR(50) NOT NULL, 
    DataUscita DATE NOT NULL, 
    CasaProduzione VARCHAR(20) NOT NULL, 
    Regista VARCHAR(20) NOT NULL, 
    Accesso BOOLEAN DEFAULT 0, 
    LimiteEta INTEGER DEFAULT 0, 
    Durata INTEGER NOT NULL, 
    NumStagioni INTEGER NOT NULL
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
CREATE TABLE IF NOT EXISTS Stagioni (
    IdContenuto INTEGER NOT NULL, 
    IdNumStagione INTEGER NOT NULL,
    IdNumEpisodi INTEGER NOT NULL,
    Durata INTEGER NOT NULL,  
    PRIMARY KEY (IdContenuto, IdNumStagione, IdNumEpisodi),
    FOREIGN KEY (IdContenuto) REFERENCES SerieTV(IdContenuto) ON DELETE CASCADE,
    FOREIGN KEY (IdNumStagione) REFERENCES Stagioni(IdNumEpisodi) ON DELETE CASCADE
); 

-- Tabella Visualizzazioni 
CREATE TABLE IF NOT EXISTS Stagioni (
    IdContenuto INTEGER NOT NULL, 
    IdNumStagione INTEGER NOT NULL,
    IdNumEpisodi INTEGER NOT NULL,
    Durata INTEGER NOT NULL,  
    PRIMARY KEY (IdContenuto, IdNumStagione, IdNumEpisodi),
    FOREIGN KEY (IdContenuto) REFERENCES SerieTV(IdContenuto) ON DELETE CASCADE,
    FOREIGN KEY (IdNumStagione) REFERENCES Stagioni(IdNumEpisodi) ON DELETE CASCADE
); 