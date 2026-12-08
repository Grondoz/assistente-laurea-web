# Assistente laurea - Ingegneria Gestionale

Sito per il chatbot che aiuta gli studenti della triennale di Ingegneria Gestionale (UniPR)
con l'iscrizione alla seduta di laurea.

Il programma dell'assistente è scritto in Python mentre l'interfaccia web è scritta in Typescript.
Per utilizzare una demo online: https://assistente-laurea.onrender.com

# Struttura

```
assistente-laurea-web/
├── .env.example              modello per il file con la chiave API (da inserire personalmente )
├── backend/                  (Python)
│   ├── assistente_laurea.py  il codice del agente
│   ├── server.py             server FastAPI che collega il sito all'assistente
│   └── requirements.txt
└── frontend/                 Typescript e Vite
   ├── index.html
    └── src/
        ├── main.ts           chat e pannello delle domande di esempio
        ├── api.ts            chiamata al server Python
        ├── domande.ts        le domande del batch di test 
        └── style.css
```

# aggiornamenti rispetto al programma di collab

Il codice dei tool è rimasto pressoche invariato,le modifiche fatte sono poche:

- la chiave API si legge dal file `.env` invece che da `userdata` di Colab;
- `previous_interaction_id` non è più una variabile globale ma viene passato a `send()`, cosi il sito può avere più conversazioni contemporaneamente.
- `send()` invece di fare `print` restituisce i passaggi uno alla volta così il sito può mostrare cosa sta facendo l'assistente.


# Cosa serve 
per utilizzare serve solo python e eventualmente nodejs per modificare il frontend

# Come avviarlo ( se si desidera farlo in locale)

## 1. Chiave API

Nella cartella `assistente-laurea-web` copia il file `.env.example` e rinomina la copia in `.env`.
Scrivi la chiave dopo l'ugual, ovvimanete la chiave è personale:

```
GEMINI_API_KEY=la-tua-chiave
```


## 2. Backend Python (NB questo solo la prima volta)

Apri un terminale nella cartella `assistente-laurea-web/backend` e crea un ambiente virtuale con le
librerie necessarie:

Su Windows:
```
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## 3. Frontend 

L'interfaccia è già compilata nella cartella `frontend/dist`, quindi per usare il sito normalmente questo passo
si può saltare. Se si vuole cambiare qualcosa nei file del frontend, ricompilala da un altro terminale nella
cartella `assistente-laurea-web/frontend`

## 4. Avvio

Dalla cartella `backend`, con l'ambiente virtuale attivo fai:

```
uvicorn server:app --port 8000
```

Poi apri il browser su **<http://localhost:8000>**. Per fermare il server premi `Ctrl+C`.

Le volte successive basta ripetere solo attivare e fare il passo 4  (attivare l'ambiente virtuale e lanciare uvicorn).

#problemi riscontrati

- "Non riesco a contattare il server": il backend Python non è avviato.
- "La chiave API non è valida": controlla il file `.env`, poi riavvia uvicorn.
- `uvicorn` non trovato: non hai attivato l'ambiente virtuale (succede molte volte ahimè)
- Sulla pagina compare `{"detail":"Not Found"}`: manca la cartella `frontend/dist`, rifai `npm run build` nel frontend.
