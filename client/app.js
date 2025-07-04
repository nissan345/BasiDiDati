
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

    // Pulizia manuale dei form
    document.getElementById('login-form').reset();
    document.getElementById('register-form').reset();

    // Nascondi eventuali dettagli aperti
    nascondiDettagli();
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
    mostraSezione('series-list-section')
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

async function mostraDettagliFilmContent(contenuto) {
    document.getElementById('detail-title').textContent = contenuto.Titolo;
    const detailContent = document.getElementById('detail-content');
    const generi = await caricaGeneriContenuto(contenuto.IdContenuto);
    const attori = await caricaAttoriContenuto(contenuto.IdContenuto);
    const generiString = generi.map(g => g.NomeGenere).join(', '); 
    const attoriString = attori.map(a => `${a.NomeAttore} ${a.CognomeAttore}`).join(', ');
    detailContent.innerHTML = `
        <div class="film-detail">
            <div class="detail-content-container">
            <div class="content-poster-container">
                <img src="/img/covers/${contenuto.IdContenuto}.jpeg" 
                     alt="Copertina ${contenuto.Titolo}"
                     class="content-poster"
                     onerror="this.classList.add('hidden'); document.getElementById('fallback-${contenuto.IdContenuto}').classList.remove('hidden')">
                <div id="fallback-${contenuto.IdContenuto}" class="poster-fallback hidden">
                    ${contenuto.Titolo}
                </div>
            </div>
            <div>
                <p><strong>Anno:</strong> ${new Date(contenuto.DataUscita).getFullYear()}</p>
                <p><strong>Genere:</strong> ${generiString || 'N/D'}</p>
                <p><strong>Produzione:</strong> ${contenuto.CasaProduzione}</p>
                <p><strong>Regista:</strong> ${contenuto.Regista}</p>
                <p><strong>Attori:</strong> ${attoriString || 'N/D'}</p>
                <p><strong>Durata:</strong> ${contenuto.Durata} min</p>
                <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.2/5)</p>
                <div class="actions" style="margin-top: 20px;">
                    <button class="btn btn-success" onclick="salvaContenuto(${contenuto.IdContenuto})">Salva</button>
                    <button class="btn" onclick="caricaFilmInVisione(${contenuto.IdContenuto})">Visualizza</button>
                </div>
            </div>
        </div>`;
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

async function mostraDettagliSerieContent(serie) {
    document.getElementById('detail-title').textContent = serie.Titolo;
    const detailContent = document.getElementById('detail-content');
    const generi = await caricaGeneriContenuto(serie.IdContenuto);
    const generiString = generi.map(g => g.NomeGenere).join(', '); 
    const attori = await caricaAttoriContenuto(serie.IdContenuto);
    const attoriString = attori.map(a => `${a.NomeAttore} ${a.CognomeAttore}`).join(', ');
    detailContent.innerHTML = `
        <div class="series-detail">
            <div class="detail-content-container">
            <div class="content-poster-container">
                <img src="/img/covers/${serie.IdContenuto}.jpeg" 
                     alt="Copertina ${serie.Titolo}"
                     class="content-poster"
                     onerror="this.classList.add('hidden'); document.getElementById('fallback-${serie.IdContenuto}').classList.remove('hidden')">
                <div id="fallback-${serie.IdContenuto}" class="poster-fallback hidden">
                    ${serie.Titolo}
                </div>
            </div>
            <div>
                <p><strong>Anno:</strong> ${new Date(serie.DataUscita).getFullYear()}</p>
                <p><strong>Genere:</strong> ${generiString || 'N/D'}</p>
                <p><strong>Produzione:</strong> ${serie.CasaProduzione}</p>
                <p><strong>Regista:</strong> ${serie.Regista}</p>
                <p><strong>Attori:</strong> ${attoriString || 'N/D'}</p>
                <p><strong>Stagioni:</strong> ${serie.NumStagioni}</p>
                <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.5/5)</p>
                <div class="actions" style="margin-top: 20px;">
                    <button class="btn btn-success" onclick="salvaContenuto(${serie.IdContenuto})">Salva</button>
                    <button class="btn" onclick="caricaTutteLeStagioni(${serie.IdContenuto})">Vedi stagioni</button>
                </div>
            </div>
        </div> `;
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
                    <p><strong>Anno:</strong> ${new Date(st.DataUscita).getFullYear()}</p>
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
                    <h4>Ep. ${ep.IdEpisodio}</h4>
                    <p><strong>Durata:</strong> ${ep.Durata} min</p>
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
        .then(e => {
            const detailContent = document.getElementById('detail-content');
            detailContent.innerHTML = `
                <div class="episode-detail">
                     <div class="series-detail">
            <div class="detail-content-container">
            <div class="content-poster-container">
                <img src="/img/covers/${IdContenuto}.jpeg" 
                     alt="Copertina ${IdEpisodio}"
                     class="content-poster"
                     onerror="this.classList.add('hidden'); document.getElementById('fallback-${IdContenuto}').classList.remove('hidden')">
                <div id="fallback-${IdContenuto}" class="poster-fallback hidden">
                    ${IdEpisodio}
                </div>
            </div>
            <div>
                            <p><strong>Stagione:</strong> ${IdStagione} - Episodio: ${IdEpisodio}</p>
                            <p><strong>Durata:</strong> ${e.Durata} min</p>
                            <p><strong>Valutazione:</strong> ⭐⭐⭐⭐☆ (4.0/5)</p>
                        </div>
                    </div>
                    <div class="actions" style="margin-top: 20px;">
                        <button class="btn" onclick="caricaEpisodiInVisione(${IdContenuto}, ${IdStagione}, ${IdEpisodio})">Visualizza</button>
                    </div>
                </div>`;
            console.log(e); 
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
                        <p><strong>Tipo:</strong> ${contenuto.Tipo === 'Film' ? 'Film' : 'Serie TV'}</p>
                        <button class="btn" onclick="${contenuto.Tipo === 'Film' ? 
                            `mostraDettagliFilm(${contenuto.IdContenuto})` : 
                            `mostraDettagliSerie(${contenuto.IdContenuto})`
                        }">Vedi dettagli</button>
                    <button class="btn btn-remove" onclick="rimuoviDaLista(${contenuto.IdContenuto}, this)">
                                ❌ Rimuovi
                            </button>
                        </div>
                    </div>`;
                container.appendChild(card);
            });
        })
        .catch(err => console.error('Errore nel caricamento contenuti salvati:', err));
}

// Funzione per rimuovere un contenuto dalla lista
function rimuoviDaLista(idContenuto, buttonElement) {
    if (!utenteCorrente || !idContenuto) return;

    if (!confirm('Sei sicuro di voler rimuovere questo contenuto dalla tua lista?')) {
        return;
    }

    fetch('/api/listaContenuti', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            idUtente: utenteCorrente.IdUtente,
            idContenuto: idContenuto
        })
    })
    .then(response => {
        if (!response.ok) throw new Error('Errore nella rimozione');
        return response.json();
    })
    .then(data => {
        // Rimuove la card dal DOM
        const card = buttonElement.closest('.content-card');
        card.parentNode.removeChild(card);
        
        // Aggiorna il contatore se necessario
        alert(data.message || 'Contenuto rimosso con successo');
    })
    .catch(error => {
        console.error('Errore:', error);
        alert('Errore durante la rimozione del contenuto');
    });
}

// Gestione visualizzazioni
function caricaFilmInVisione(IdContenuto) {
    if (!utenteCorrente) return;

    fetch(`/api/contenuti/${IdContenuto}/accesso?idUtente=${utenteCorrente.IdUtente}`)
    .then(res => {
        if (res.status === 403) {
            return res.json().then(data => {
                // Usa data.message per ottenere il messaggio completo
                throw new Error(data.message);
            });
        }
        if (!res.ok) {
            throw new Error('Accesso non valido');
        }
        return res.json();
    })
    .then(() => {
        return fetch(`/api/visualizzazioneFilm/${utenteCorrente.IdUtente}/${IdContenuto}`);
    })
    .then(res => {
        if (res.status === 404) throw new Error('Nessun progresso');
        return res.json();
    })
    .then(data => {
        alert(`Riprendi film dal minuto ${data.TempoVisualizzazione}`);       
    })
    .catch(error => {
        if (error.message === 'Nessun progresso') {
            alert('Inizia la riproduzione dall\'inizio');
        } 
        // Controlla i nuovi messaggi di errore
        else if (error.message.includes('premium') || error.message.includes('età')) {
            alert(`Accesso negato: ${error.message}`);
        } 
        else {
            alert('Inizia la riproduzione dall\'inizio');
        }
    });
}

function caricaEpisodiInVisione(IdContenuto, IdStagione, IdEpisodio) {
    if (!utenteCorrente) return;

    fetch(`/api/contenuti/${IdContenuto}/accesso?idUtente=${utenteCorrente.IdUtente}`)
    .then(res => {
        if (res.status === 403) {
            return res.json().then(data => {
                // Usa data.message per ottenere il messaggio completo
                throw new Error(data.message);
            });
        }
        if (!res.ok) {
            throw new Error('Accesso non valido');
        }
        return res.json();
    })
    .then(() => {
        fetch(`/api/visualizzazioneEpisodi/${utenteCorrente.IdUtente}/${IdContenuto}/${IdStagione}/${IdEpisodio}`);
    })
    .then(res => {
        if (res.status === 404) throw new Error('Nessun progresso');
        return res.json();
    })
    .then(data => {
        alert(`Riprendi film dal minuto ${data.TempoVisualizzazione}`);       
    })
    .catch(error => {
        if (error.message === 'Nessun progresso') {
            alert('Inizia la riproduzione dall\'inizio');
        } 
        // Controlla i nuovi messaggi di errore
        else if (error.message.includes('premium') || error.message.includes('età')) {
            alert(`Accesso negato: ${error.message}`);
        } 
        else {
            alert('Inizia la riproduzione dall\'inizio');
        }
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
    .then(r => {
        console.log('Response status:', r.status);
        if (!r.ok) {
            return r.text().then(text => {
                throw new Error(`Status HTTP non OK: ${r.status} - ${text}`);
            });
        }
        return r.json();

    })
    .then(response => {
        console.log('Response JSON:', response);
        alert(response.message || "Contenuto salvato con successo!");
        document.getElementById('personal-content-section').classList.add('hidden');
        document.getElementById('saved-content-container').classList.remove('hidden');
        caricaContenutiSalvati();
    })
    .catch(error => {
        console.error('Errore salvataggio contenuto:', error);
        alert("Errore durante il salvataggio: " + error.message);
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

async function caricaGeneriContenuto(idContenuto) {
    try {
        const response = await fetch(`/api/generi/${idContenuto}`);
        if (!response.ok) {
            throw new Error('Errore nel caricamento generi');
        }
        return await response.json();
    } catch (error) {
        console.error('Errore nel caricamento generi:', error);
        return [];
    }
}

async function caricaAttoriContenuto(idContenuto) {
    try {
        console.log('Caricamento attori per IdContenuto:', idContenuto); // Debug
        const response = await fetch(`/api/attori/${idContenuto}`);
        if (!response.ok) {
            throw new Error('Errore nel caricamento attori');
        }
        const attori = await response.json();
        console.log('Attori ricevuti:', attori); // Debug
        return attori;
    } catch (error) {
        console.error('Errore nel caricamento attori:', error);
        return [];
    }
}

function ricerca(){
    if(!utenteCorrente) return;
    const titolo = document.getElementById('search-titolo').value || '';

    const params = new URLSearchParams({
                                        Titolo: titolo,
                                    });

        fetch(`/api/contenuti/search?${params}`)
        .then(r => r.json())
        .then(contenuti => {
            const container = document.getElementById('search-results-container');
            container.innerHTML = '';
            
            if (contenuti.length === 0) {
                container.innerHTML = '<p>Nessun contenuto trovato</p>';
                return;
            }
            
            contenuti.forEach(contenuto => {
                const card = document.createElement('div');
                card.className = 'content-card';
                card.innerHTML = `
                    <div class="content-info">
                        <h3>${contenuto.Titolo}</h3>
                        <p><strong>Tipo:</strong> ${contenuto.Tipo === 'Film' ? 'Film' : 'Serie TV'}</p>
                        <button class="btn" onclick="${contenuto.Tipo === 'Film' ? 
                            `mostraDettagliFilm(${contenuto.IdContenuto})` : 
                            `mostraDettagliSerie(${contenuto.IdContenuto})`
                        }">Vedi dettagli</button>
                    </div>`;
                container.appendChild(card);
            });
        })
        .catch(err => console.error('Errore nel trovare contenuti:', err));
}

