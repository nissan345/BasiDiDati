-- Inserimento dati all'interno del database 

-- Inserimento Utenti 
INSERT INTO Utenti (IdUtente, Nome, Cognome, DataNascita, DataIscrizione, Abbonamento, Password) VALUES
('mertiu', 'Marta', 'Rossi', '2017-07-14', '2025-06-26', 1, 'blck'),
('fede','Federico', 'Verdi', '1990-05-16', '2024-11-07', 0, 'barbie'),
('mark','Marco', 'Ciceroni', '2010-03-23', '2005-03-08', 0, 'pluto'),
('veri','Sara', 'Verani', '1998-10-22', '2023-07-28', 1, 'pippo'); 

-- Inserimento Contenuti 
INSERT INTO Contenuti (Titolo, DataUscita, CasaProduzione, Regista, LimiteEta, Tipo) VALUES
('Harry Potter e la pietra filosofale','2001-12-06','Warner Bros', 'Chris Columbus', 10, 'Film'),
('Adventure Time','2010-04-05','Cartoon Network', 'Pendleton Ward', 10, 'Serie TV'),
('Oceania 2','2024-11-27','Walt Disney', 'Dave G. Derrick Jr.', 6, 'Film'),
('Matrix','1999-05-07','Warner Bros', 'Andy Wachowski', 16, 'Film'), 
('Fear Street: Prom Queen', '2025-05-23','Chemin Entertainment', 'Matt Palmer', 18, 'Film'),
('Stranger Things', '2016-07-15', 'Camp Hero Productions', 'Duffer Brothers', 16, 'Serie TV'),
('Nana', '2006-04-05', 'Madhouse', 'Morio Asaka', 10, 'Serie TV'),
('When The Life Gives You Tangerines', '2025-03-07', 'Pan Entertainment','Lee Yoon-jung', 13, 'Serie TV'),
('Jujutsu Kaisen', '2020-10-03', 'MAPPA', 'Sunghoo Park', 16, 'Serie TV');

-- Inserimento Film 
INSERT INTO Film (IdContenuto, Durata) VALUES
(1, 152),   -- Harry Potter
(3, 100),   -- Oceania 2
(4, 136),   -- Matrix
(5,90);     -- Fear Street: Prom Queen

-- Inserimento Serie TV 
INSERT INTO SerieTV (IdContenuto, NumStagioni) VALUES
(2, 3),    -- Adventure Time
(6, 4),     -- stranger Things
(7, 1),     -- Nana
(8, 1),     -- When the life gives you tangerines
(9, 2);     -- Jujutsu Kaisen

-- Inserimento Stagioni
INSERT INTO Stagioni (IdContenuto, IdStagione, NumEpisodi) VALUES
(2, 1, 3),  -- Adventure Time Stagione 1
(2, 2, 5),  -- Adventure Time Stagione 2
(2, 3, 6),  -- Adventure Time Stagione 3
(6, 1, 4),  -- Stranger Things Stagione 1
(6, 2, 5),  -- Stranger Things Stagione 2
(6, 3, 4),  -- Stranger Things Stagione 3
(6, 4, 5),  -- Stranger Things Stagione 4
(7, 1, 5),  -- Nana Stagione 1 
(8, 1, 6),  -- When the life gives you tangerines Stagione 1
(9, 1, 6),  -- Jujutsu Kaisen Stagione 1
(9, 2, 4);  -- Jujutsu Kaisen Stagione 2

-- Inserimento Episodi 
INSERT INTO Episodi (IdContenuto, IdStagione, IdEpisodio, Durata) VALUES
-- Adventure Time Stagione 1
(2, 1, 1, 11),
(2, 1, 2, 11),
(2, 1, 3, 11),
-- Adventure Time Stagione 2
(2, 2, 1, 11),
(2, 2, 2, 45),
(2, 2, 3, 10),
(2, 2, 4, 11),
(2, 2, 5, 11),
-- Adventure Time Stagione 3
(2, 3, 1, 11),
(2, 3, 2, 11),
(2, 3, 3, 12),
(2, 3, 4, 12),
(2, 3, 5, 11),
(2, 3, 6, 11),
-- Stranger Things Stagione 1
(6, 1, 1, 45),
(6, 1, 2, 40),
(6, 1, 3, 50),
(6, 1, 4, 120),
-- Stranger Things Stagione 2
(6, 2, 1, 55),
(6, 2, 2, 50),
(6, 2, 3, 45),
(6, 2, 4, 45),
(6, 2, 5, 79),
-- Stranger Things Stagione 3
(6, 3, 1, 78),
(6, 3, 2, 65),
(6, 3, 3, 80),
(6, 3, 4, 145),
-- Stranger Things Stagione 4
(6, 4, 1, 45),
(6, 4, 2, 50),
(6, 4, 3, 55),
(6, 4, 4, 50),
(6, 4, 5, 150),
-- Nana Stagione 1 
(7, 1, 1, 20),
(7, 1, 2, 25),
(7, 1, 3, 22),
(7, 1, 4, 20),
(7, 1, 5, 21),
-- When the life gives you tangerines Stagione 1
(8, 1, 1, 50),
(8, 1, 2, 51),
(8, 1, 3, 55),
(8, 1, 4, 45),
(8, 1, 5, 57),
(8, 1, 6, 63),
-- Jujutsu Kaisen Stagione 1
(9, 1, 1, 20),
(9, 1, 2, 22),
(9, 1, 3, 20),
(9, 1, 4, 22),
(9, 1, 5, 21),
(9, 1, 6, 20),
-- Jujutsu Kaisen Stagione 1
(9, 2, 1, 20),
(9, 2, 2, 21),
(9, 2, 3, 23),
(9, 2, 4, 25);

-- Inserimento Attori
INSERT INTO Attori(NomeAttore, CognomeAttore) VALUES
('Daniel', 'Radcliffe'),
('Rupert', 'Grint'),
('Emma', 'Watson'),
('Jeremy', 'Shada'),
('John' ,'DiMaggio'),
('Aulii', 'Cravalho'),
('Keanu', 'Reeves'),
('Olivia','Scott Welch'),
('Millie Bobby', 'Brown'),
('Ai', 'Yazawa'),
('Min-ki', 'Lee'),
('Junya', 'Enoki');

INSERT INTO AttoriContenuti(IdAttore, IdContenuto) VALUES
(1, 1),     -- Daniel Radcliffe, Harry Potter
(2, 1),     -- Rupert Grint, Harry Potter
(3, 1),     -- Emma Watson, Harry Potter
(4, 2),     -- Jeremy Shada, Adventure Time
(5, 2),     -- John DiMaggio, Adventure Time
(6, 3),     -- Aulii Cravalho, Oceania 2
(7, 4),     -- Keanu Reeves, Matrix
(8, 5),     -- Olivia Scott Welch, Fear Street: Prom Queen
(9, 6),     -- Millie Bobby Brown, Stranger Things
(10, 7),    -- Ai Yazawa, Nana
(11, 8),    -- Min-ki Lee, When The life gives you tangerines
(12, 9);    -- Junya Enoki, Jujutsu Kaisen

INSERT INTO Generi(NomeGenere) VALUES
('Avventura'),
('Fantastico'),
('Commedia'),
('Drammatico'),
('Fantascienza'),
('Horror'),
('Romantico'),
('Anime'),
('Shonen'),
('Azione'),
('Animazione');

INSERT INTO GeneriContenuti(IdGenere, IdContenuto) VALUES
(1, 1),     -- Avventura, Harry Potter
(2, 1),     -- Fantastico, Harry Potter

(1, 2),     -- Avventura, Adventure Time
(2, 2),     -- Fantastico, Adventure Time
(10, 2),    -- Azione, Adventure Time
(11, 2),    -- Animazione, Adventure Time

(1, 3),     -- Avventura, Oceania 2
(11, 3),    -- Animazione, Oceania 2

(3, 4),     -- Drammatico, Matrix
(4, 4),     -- Fantascienza, Matrix
(10, 4),    -- Azione, Matrix

(5, 5),     -- Horror, Fear Street Prom Queen 

(3, 6),     -- Drammatico, Stranger Things
(4, 6),     -- Fantascienza, Stranger Things

(7, 7),     -- Romantico, Nana
(8, 7),     -- Anime, Nana

(3, 8),     -- Drammatico, When Life Gives You Tangerines 
(7, 8),     -- Romantico, When Life Gives You Tangerines

(5, 9),     -- Fantascienza, Jujutsu Kaisen
(8, 9),     -- Anime, Jujutsu Kaisen
(9, 9),     -- Shonen, Jujutsu Kaisen
(10, 9);    -- Azione, Jujutsu Kaisengit

INSERT INTO VisualizzazioneEpisodi(IdUtente, IdContenuto, IdStagione, IdEpisodio, TempoVisualizzazione ) VALUES
('mark', 2, 1, 1, 5),  --Primo episodio di Adventure Time 1° Stagione
('mark', 9, 1, 1, 20); --Primo episodio di Jujutsu Kaisen, 1° Stagione

INSERT INTO VisualizzazioneFilm(IdUtente, IdContenuto,TempoVisualizzazione) VALUES
('fede',1, 90),    -- Visualizzazione Harry Potter
('mertiu',3, 50),  -- Visualizzazione Oceania 2
('mark',4, 16);    -- Visualizzazione Matrix