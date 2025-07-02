
        let utenteCorrente = null;
        let contentCache = {};

        // Funzioni di utilità
        function mostraSezione(idSezione) {
            document.querySelectorAll('.content-section').forEach(sezione => {
                sezione.classList.add('hidden');
            });
            
            document.getElementById(idSezione).classList.remove('hidden');
            document.getElementById('content-detail-section').classList.add('hidden');
        }

        function nascondiDettagli() {
            document.getElementById('content-detail-section').classList.add('hidden');
        }

        function logout() {
            utenteCorrente = null;
            document.getElementById('main-section').classList.add('hidden');
            document.getElementById('auth-section').classList.remove('hidden');
        }

        // Gestione autenticazione
        function login(e) {
            e.preventDefault();
            const user = document.getElementById('login-username').value;
            const pass = document.getElementById('login-password').value;

            if (!user || !pass) {
                document.getElementById('login-msg').textContent = 'Inserisci username e password';
                document.getElementById('login-msg').className = 'message error';
                return;
            }
            
            fetch('/api/utenti/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ IdUtente: user, Password: pass })
            })
            .then(r => r.json())
            .then(d => {
                if (d.utente) {
                    console.log('Risposta login:', d); // Debug
                    
                    utenteCorrente = d.utente;
                    document.getElementById('auth-section').classList.add('hidden');
                    document.getElementById('main-section').classList.remove('hidden');
                    caricaContenuti();
                    
                    document.getElementById('login-msg').textContent = d.message;
                    document.getElementById('login-msg').className = 'message success';
                } else {
                    document.getElementById('login-msg').textContent = d.error || 'Login fallito';
                    document.getElementById('login-msg').className = 'message error';
                }
            })
            .catch(error => {
                console.error('Errore login:', error);
                document.getElementById('login-msg').textContent = 'Errore di connessione';
                document.getElementById('login-msg').className = 'message error';
            });
        }

        function registrazione(e) {
            e.preventDefault();
            const nome = document.getElementById('reg-nome').value;
            const cognome = document.getElementById('reg-cognome').value;
            const user = document.getElementById('reg-username').value;
            const pass = document.getElementById('reg-password').value;
            const nascita = document.getElementById('reg-dataNascita').value;
            const abbonamento = document.getElementById('reg-abbonamento').value;

            if (!user || !pass || !nome || !cognome || !nascita || !abbonamento) {
                document.getElementById('reg-msg').textContent = 'Inserisci i campi obbligatori!';
                document.getElementById('reg-msg').className = 'message error';
                return;
            }
            
            fetch('/api/utenti/registrazione', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    IdUtente: user, 
                    Password: pass, 
                    Nome: nome, 
                    Cognome: cognome, 
                    DataNascita: nascita, 
                    Abbonamento: abbonamento 
                })
            })
            .then(r => r.json())
            .then(re => {
                if (re.utente) {
                    utenteCorrente = re.utente;
                    document.getElementById('auth-section').classList.add('hidden');
                    document.getElementById('main-section').classList.remove('hidden');
                    caricaContenuti();
                    
                    document.getElementById('reg-msg').textContent = re.message;
                    document.getElementById('reg-msg').className = 'message success';
                } else {
                    document.getElementById('reg-msg').textContent = re.error || 'Registrazione fallita';
                    document.getElementById('reg-msg').className = 'message error';
                }
            })
            .catch(error => {
                console.error('Errore Registrazione:', error);
                document.getElementById('reg-msg').textContent = 'Errore di connessione';
                document.getElementById('reg-msg').className = 'message error';
            });
        }

        // Caricamento contenuti
        function caricaContenuti() {
            caricaTuttiIFilm();
            caricaTutteLeSerie();
            caricaContenutiSalvati();
            mostraSezione('film-list-section');
        }

        function caricaTuttiIFilm() {
            fetch('/api/film')
                .then(res => res.json())
                .then(film => {
                    const container = document.getElementById('film-list-container');
                    container.innerHTML = '';
                    
                    film.forEach(film => {
                        const card = document.createElement('div');
                        card.className = 'content-card';
                        card.innerHTML = `
                            <div class="content-info">
                                <h3>${film.Titolo}</h3>
                                <p><strong>Anno:</strong> ${new Date(film.DataUscita).getFullYear()}</p>
                                <p><strong>Durata:</strong> ${film.Durata} min</p>
                                <button class="btn" onclick="mostraDettagliFilm(${film.IdContenuto})">Dettagli</button>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                });
        }

        function caricaTutteLeSerie() {
            fetch('/api/serieTV')
                .then(res => res.json())
                .then(serie => {
                    const container = document.getElementById('series-list-container');
                    container.innerHTML = '';
                    
                    serie.forEach(serie => {
                        const card = document.createElement('div');
                        card.className = 'content-card';
                        card.innerHTML = `
                            <div class="content-info">
                                <h3>${serie.Titolo}</h3>
                                <p><strong>Stagioni:</strong> ${serie.NumStagioni}</p>
                                <button class="btn" onclick="mostraDettagliSerie(${serie.IdContenuto})">Dettagli</button>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                });
        }

        // Gestione dettagli contenuti
        function mostraDettagliFilm(IdContenuto) {
            if (contentCache[IdContenuto]) {
                mostraDettagliFilmContent(contentCache[IdContenuto]);
                return;
            }
            
            fetch(`/api/film/${IdContenuto}`)
                .then(res => res.json())
                .then(contenuto => {
                    contentCache[IdContenuto] = contenuto;
                    mostraDettagliFilmContent(contenuto);
                });
        }

        function mostraDettagliFilmContent(contenuto) {
            document.getElementById('detail-title').textContent = contenuto.Titolo;
            const detailContent = document.getElementById('detail-content');
            detailContent.innerHTML = `
                <div class="film-detail">
                    <img src="https://via.placeholder.com/300x450?text=Copertina+Film" alt="Copertina ${contenuto.Titolo}" style="float: left; margin-right: 20px; width: 300px; border-radius: 8px;">
                    <div>
                        <p><strong>Anno:</strong> ${new Date(contenuto.DataUscita).getFullYear()}</p>
                        <p><strong>Genere:</strong> ${contenuto.Genere}</p>
                        <p><strong>Produzione:</strong> ${contenuto.CasaProduzione}</p>
                        <p><strong>Regista:</strong> ${contenuto.Regista}</p>
                        <p><strong>Durata:</strong> ${contenuto.Durata} min</p>
                        <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.2/5)</p>
                        <p><strong>Trama:</strong> ${contenuto.Trama || 'Non disponibile'}</p>
                        <div class="actions" style="margin-top: 20px;">
                            <button class="btn btn-success" onclick="salvaContenuto(${contenuto.IdContenuto})">Salva</button>
                            <button class="btn" onclick="caricaFilmInVisione(${contenuto.IdContenuto})">Riprendi visione</button>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('content-detail-section').classList.remove('hidden');
        }

        function mostraDettagliSerie(IdContenuto) {
            if (contentCache[IdContenuto]) {
                mostraDettagliSerieContent(contentCache[IdContenuto]);
                return;
            }
            
            fetch(`/api/serieTV/${IdContenuto}`)
                .then(res => res.json())
                .then(serie => {
                    contentCache[IdContenuto] = serie;
                    mostraDettagliSerieContent(serie);
                });
        }

        function mostraDettagliSerieContent(serie) {
            document.getElementById('detail-title').textContent = serie.Titolo;
            const detailContent = document.getElementById('detail-content');
            detailContent.innerHTML = `
                <div class="series-detail">
                    <img src="https://via.placeholder.com/300x450?text=Copertina+Serie" alt="Copertina ${serie.Titolo}" style="float: left; margin-right: 20px; width: 300px; border-radius: 8px;">
                    <div>
                        <p><strong>Anno:</strong> ${new Date(serie.DataUscita).getFullYear()}</p>
                        <p><strong>Genere:</strong> ${serie.Genere}</p>
                        <p><strong>Produzione:</strong> ${serie.CasaProduzione}</p>
                        <p><strong>Regista:</strong> ${serie.Regista}</p>
                        <p><strong>Stagioni:</strong> ${serie.NumStagioni}</p>
                        <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.5/5)</p>
                        <p><strong>Trama:</strong> ${serie.Trama || 'Non disponibile'}</p>
                        <div class="actions" style="margin-top: 20px;">
                            <button class="btn btn-success" onclick="salvaContenuto(${serie.IdContenuto})">Salva</button>
                            <button class="btn" onclick="caricaTutteLeStagioni(${serie.IdContenuto})">Vedi stagioni</button>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('content-detail-section').classList.remove('hidden');
        }

        // Gestione stagioni ed episodi
        function caricaTutteLeStagioni(IdContenuto) {
            fetch(`/api/stagioni/serieTV/${IdContenuto}/stagioni`)
                .then(r => r.json())
                .then(stagioni => {
                    document.getElementById('detail-title').textContent = 'Stagioni';
                    const detailContent = document.getElementById('detail-content');
                    detailContent.innerHTML = '<h3>Stagioni</h3>';
                    
                    stagioni.forEach(st => {
                        const stDiv = document.createElement('div');
                        stDiv.className = 'season-card';
                        stDiv.innerHTML = `
                            <h4>Stagione ${st.IdStagione}</h4>
                            <p><strong>Episodi:</strong> ${st.NumEpisodi}</p>
                            <p><strong>Anno:</strong> ${new Date(st.Anno).getFullYear()}</p>
                            <button class="btn" onclick="caricaTuttiGliEpisodi(${IdContenuto}, ${st.IdStagione})">Vedi Episodi</button>
                        `;
                        detailContent.appendChild(stDiv);
                    });
                    
                    document.getElementById('content-detail-section').classList.remove('hidden');
                });
        }

        function caricaTuttiGliEpisodi(IdContenuto, IdStagione) {
            fetch(`/api/episodi/serieTV/${IdContenuto}/stagioni/${IdStagione}/episodi`)
                .then(r => r.json())
                .then(episodi => {
                    document.getElementById('detail-title').textContent = `Stagione ${IdStagione}`;
                    const detailContent = document.getElementById('detail-content');
                    detailContent.innerHTML = `<h3>Episodi - Stagione ${IdStagione}</h3>`;
                    
                    episodi.forEach(ep => {
                        const epDiv = document.createElement('div');
                        epDiv.className = 'episode-card';
                        epDiv.innerHTML = `
                            <h4>Ep. ${ep.IdEpisodio}: ${ep.Titolo}</h4>
                            <p><strong>Durata:</strong> ${ep.Durata} min</p>
                            <p><strong>Data pubblicazione:</strong> ${new Date(ep.DataPubblicazione).toLocaleDateString()}</p>
                            <button class="btn" onclick="mostraDettaglioEpisodio(${IdContenuto}, ${ep.IdStagione}, ${ep.IdEpisodio})">Dettagli</button>
                        `;
                        detailContent.appendChild(epDiv);
                    });
                    
                    document.getElementById('content-detail-section').classList.remove('hidden');
                });
        }

        function mostraDettaglioEpisodio(IdContenuto, IdStagione, IdEpisodio) {
            fetch(`/api/episodi/serieTV/${IdContenuto}/stagioni/${IdStagione}/episodi/${IdEpisodio}`)
                .then(res => res.json())
                .then(episodio => {
                    document.getElementById('detail-title').textContent = episodio.Titolo;
                    const detailContent = document.getElementById('detail-content');
                    detailContent.innerHTML = `
                        <div class="episode-detail">
                            <div style="display: flex; gap: 20px; margin-bottom: 20px;">
                                <img src="https://via.placeholder.com/200x300?text=Copertina+Episodio" alt="Copertina episodio" style="border-radius: 8px;">
                                <div>
                                    <p><strong>Stagione:</strong> ${IdStagione} - Episodio: ${IdEpisodio}</p>
                                    <p><strong>Durata:</strong> ${episodio.Durata} min</p>
                                    <p><strong>Data pubblicazione:</strong> ${new Date(episodio.DataPubblicazione).toLocaleDateString()}</p>
                                    <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.0/5)</p>
                                </div>
                            </div>
                            <p><strong>Trama:</strong> ${episodio.Trama || 'Non disponibile'}</p>
                            <div class="actions" style="margin-top: 20px;">
                                <button class="btn" onclick="caricaEpisodiInVisione(${IdContenuto}, ${IdStagione}, ${IdEpisodio})">Riprendi visione</button>
                            </div>
                        </div>
                    `;
                    
                    document.getElementById('content-detail-section').classList.remove('hidden');
                });
        }

        // Gestione contenuti salvati
        function caricaContenutiSalvati() {
            if (!utenteCorrente) return;
            
            fetch(`/api/listaContenuti/utente/${utenteCorrente.IdUtente}`)
                .then(r => r.json())
                .then(contenuti => {
                    const container = document.getElementById('saved-content-container');
                    container.innerHTML = '';
                    
                    if (contenuti.length === 0) {
                        container.innerHTML = '<p>Nessun contenuto salvato</p>';
                        return;
                    }
                    
                    contenuti.forEach(contenuto => {
                        const card = document.createElement('div');
                        card.className = 'content-card';
                        card.innerHTML = `
                            <div class="content-info">
                                <h3>${contenuto.Titolo}</h3>
                                <p><strong>Tipo:</strong> ${contenuto.Durata ? 'Film' : 'Serie TV'}</p>
                                <button class="btn" onclick="${contenuto.Durata ? 
                                    `mostraDettagliFilm(${contenuto.IdContenuto})` : 
                                    `mostraDettagliSerie(${contenuto.IdContenuto})`
                                }">Vedi dettagli</button>
                            </div>
                        `;
                        container.appendChild(card);
                    });
                })
                .catch(err => console.error('Errore nel caricamento contenuti salvati:', err));
        }

        // Gestione visualizzazioni
        function caricaFilmInVisione(IdContenuto) {
            if (!utenteCorrente) return;
            
            fetch(`/api/visualizzazioneFilm/${utenteCorrente.IdUtente}/${IdContenuto}`)
                .then(res => {
                    if (res.status === 404) throw new Error('Nessun progresso');
                    return res.json();
                })
                .then(data => {
                    alert(`Riprendi film dal minuto ${data.TempoVisualizzazione}`);
                    // Implementa qui il player video
                })
                .catch(() => {
                    alert('Inizia la riproduzione dall\'inizio');
                    // Implementa qui il player video
                });
        }

        function caricaEpisodiInVisione(IdContenuto, IdStagione, IdEpisodio) {
            if (!utenteCorrente) return;
            
            fetch(`/api/visualizzazioneEpisodi/${utenteCorrente.IdUtente}/${IdContenuto}/${IdStagione}/${IdEpisodio}`)
                .then(res => {
                    if (res.status === 404) throw new Error('Nessun progresso');
                    return res.json();
                })
                .then(data => {
                    alert(`Riprendi episodio dal minuto ${data.TempoVisualizzazione}`);
                    // Implementa qui il player video
                })
                .catch(() => {
                    alert('Inizia la riproduzione dall\'inizio');
                    // Implementa qui il player video
                });
        }

        // Salvataggio contenuti
        function salvaContenuto(id) {
            if (!utenteCorrente) {
                alert('Devi effettuare il login per salvare i contenuti');
                return;
            }
            
            fetch('/api/listaContenuti/salva', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    IdUtente: utenteCorrente.IdUtente, 
                    IdContenuto: id 
                })
            })
            .then(r => r.json())
            .then(response => {
                alert(response.message || "Contenuto salvato con successo!");
                caricaContenutiSalvati();
            })
            .catch(error => {
                console.error('Errore salvataggio contenuto:', error);
                alert("Errore durante il salvataggio");
            });
        }

        // Inizializzazione
        document.addEventListener('DOMContentLoaded', () => {
            // Event listener per il caricamento iniziale
            if (window.location.hash === '#main') {
                // Simula un utente loggato per demo
                utenteCorrente = { IdUtente: "demo" };
                document.getElementById('auth-section').classList.add('hidden');
                document.getElementById('main-section').classList.remove('hidden');
                caricaContenuti();
            }
        });
    
