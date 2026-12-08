import './style.css';
import { inviaMessaggio, type Evento } from './api';
import { categorie, scenari, type Scenario } from './domande';

const messaggi = document.getElementById('messaggi') as HTMLDivElement;
const form = document.getElementById('form') as HTMLFormElement;
const input = document.getElementById('input') as HTMLTextAreaElement;
const btnInvia = document.getElementById('btn-invia') as HTMLButtonElement;
const btnStop = document.getElementById('btn-stop') as HTMLButtonElement;
const btnNuova = document.getElementById('btn-nuova') as HTMLButtonElement;
const btnDomande = document.getElementById('btn-domande') as HTMLButtonElement;
const pannello = document.getElementById('pannello') as HTMLElement;
const overlay = document.getElementById('overlay') as HTMLDivElement;
const cerca = document.getElementById('cerca') as HTMLInputElement;
const filtro = document.getElementById('filtro-categoria') as HTMLSelectElement;
const listaDomande = document.getElementById('lista-domande') as HTMLDivElement;
const conteggio = document.getElementById('conteggio') as HTMLElement;
// id dell'ultima interazione per ricordarlo a gemini
let previousInteractionId = '';
let inAttesa = false;
let controller: AbortController | null = null;
// cambia a ogni chat nuova
let chatCorrente = 0;

function crea<K extends keyof HTMLElementTagNameMap>(tag: K, classe = '', testo = '') {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  if (testo) el.textContent = testo;
  return el;
}

function vaiInFondo() {
  messaggi.scrollTop = messaggi.scrollHeight;
}


// Qua per i link e metto in grassetto le righe che iniziano con #
function formatta(testo: string) {
  const frammento = document.createDocumentFragment();
  for (const riga of testo.split('\n')) {
    const titolo = riga.match(/^#+\s*(.*)$/);
    const contenitore = titolo ? crea('strong') : frammento;
    const parti = (titolo ? titolo[1] : riga).split(/(https?:\/\/[^\s)]+)/);
    for (const parte of parti) {
      if (/^https?:\/\//.test(parte)) {
        const a = crea('a', '', parte);
        a.href = parte;
        a.target = '_blank';
        a.rel = 'noopener';
        contenitore.append(a);
      } else {
        contenitore.append(parte);
      }
    }
    if (titolo) frammento.append(contenitore);
    frammento.append('\n');
  }
  return frammento;
}

function mostraBenvenuto() {
  const box = crea('div', 'benvenuto');
  box.append(
    crea('h2', '', 'Ciao!'),
    crea(
      'p',
      '',
      'Puoi chiedermi come funziona l\'iscrizione alla seduta di laurea, farti calcolare le scadenze, ' +
        'stimare il voto finale o controllare se hai tutto in regola.',
    ),
    crea('p', 'nota', 'Nel pannello delle domande di esempio puoi cliccarne una per provarla subito.'),
  );
  messaggi.append(box);
}

function aggiungiMessaggioUtente(testo: string) {
  messaggi.querySelector('.benvenuto')?.remove();
  messaggi.append(crea('div', 'msg utente', testo));
  vaiInFondo();
}

function tabella(dati: Record<string, unknown>) {
  const pre = crea('pre');
  pre.textContent = JSON.stringify(dati, null, 2);
  return pre;
}

async function invia(testo: string) {
  testo = testo.trim();
  if (!testo || inAttesa) return false;
  chiudiPannello();
  input.value = '';
  ridimensiona();

  aggiungiMessaggioUtente(testo);
  const risposta = crea('div', 'msg assistente');
  const dettagli = crea('div', 'dettagli');
  const stato = crea('div', 'stato', 'Sto pensando...');
  const corpo = crea('div', 'testo');
  risposta.append(dettagli, stato, corpo);
  messaggi.append(risposta);
  vaiInFondo();

  inAttesa = true;
  btnInvia.hidden = true;
  btnStop.hidden = false;
  controller = new AbortController();
  const questaChat = chatCorrente;
  let ok = false;
  let ultimoTool: HTMLDetailsElement | null = null;

  const gestisci = (e: Evento) => {
    if (questaChat !== chatCorrente) return;
    if (e.type === 'status') {
      stato.textContent = e.message;
    } else if (e.type === 'thought') {
      const d = crea('details', 'ragionamento');
      d.append(crea('summary', '', 'Ragionamento'), crea('div', '', e.text));
      dettagli.append(d);
    } else if (e.type === 'tool_call') {
      ultimoTool = crea('details', 'tool');
      ultimoTool.append(crea('summary', '', `Uso il tool ${e.name}`), crea('div', 'etichetta', 'Parametri'), tabella(e.args));
      dettagli.append(ultimoTool);
      stato.textContent = `Sto usando ${e.name}...`;
    } else if (e.type === 'tool_result') {
      if (ultimoTool) {
        ultimoTool.querySelector('summary')!.textContent = `Tool usato: ${e.name}`;
        ultimoTool.append(crea('div', 'etichetta', 'Risultato'), tabella(e.result));
      }
      stato.textContent = 'Preparo la risposta...';
    } else if (e.type === 'answer') {
      corpo.append(formatta(e.text || '(nessuna risposta)'));
      previousInteractionId = e.interaction_id;
      ok = true;
    } else if (e.type === 'error') {
      corpo.classList.add('errore');
      corpo.textContent = e.message;
    }
    vaiInFondo();
  };

  try {
    await inviaMessaggio(testo, previousInteractionId, gestisci, controller.signal);
    if (!ok && !corpo.textContent) {
      corpo.classList.add('errore');
      corpo.textContent = 'La risposta si è interrotta, riprova.';
    }
  } catch (err) {
    corpo.classList.add('errore');
    corpo.textContent =
      (err as Error).name === 'AbortError'
        ? 'Risposta interrotta.'
        : 'Non riesco a contattare il server. È avviato?';
  } finally {
    stato.remove();
    if (questaChat === chatCorrente) {
      inAttesa = false;
      btnInvia.hidden = false;
      btnStop.hidden = true;
      input.focus();
    }
  }
  return ok;
}

async function avviaScenario(scenario: Scenario) {
  nuovaChat();
  const questaChat = chatCorrente;
  for (const turno of scenario.turns) {
    if (questaChat !== chatCorrente) return;
    if (!(await invia(turno))) return;
  }
}

function nuovaChat() {
  chatCorrente++;
  controller?.abort();
  inAttesa = false;
  btnInvia.hidden = false;
  btnStop.hidden = true;
  previousInteractionId = '';
  messaggi.innerHTML = '';
  mostraBenvenuto();
  input.focus();
}

//pannello  con domande di esempio

function senzaAccenti(s: string) {
  return s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function aggiornaLista() {
  const testo = senzaAccenti(cerca.value.trim());
  const cat = filtro.value;
  listaDomande.innerHTML = '';
  let totale = 0;

  for (const c of categorie) {
    if (cat && cat !== c.id) continue;
    const trovate = c.questions.filter((q) => senzaAccenti(q.text).includes(testo));
    if (trovate.length === 0) continue;
    totale += trovate.length;

    const gruppo = crea('section', 'gruppo');
    gruppo.append(crea('h3', '', c.title));
    for (const q of trovate) {
      const b = crea('button', 'domanda', q.text);
      b.type = 'button';
      b.addEventListener('click', () => invia(q.text));
      gruppo.append(b);
    }
    listaDomande.append(gruppo);
  }

  if (!cat || cat === 'scenari') {
    const trovati = scenari.filter((s) => s.turns.some((t) => senzaAccenti(t).includes(testo)));
    if (trovati.length > 0) {
      const gruppo = crea('section', 'gruppo');
      gruppo.append(crea('h3', '', 'Conversazioni in più turni'));
      for (const s of trovati) {
        totale++;
        const b = crea('button', 'domanda scenario');
        b.type = 'button';
        b.append(crea('strong', '', s.title), crea('span', '', s.turns[0]));
        b.title = 'Apre una nuova chat e invia i messaggi uno alla volta';
        b.addEventListener('click', () => avviaScenario(s));
        gruppo.append(b);
      }
      listaDomande.append(gruppo);
    }
  }

  conteggio.textContent = totale === 1 ? '1 domanda' : `${totale} domande`;
  if (totale === 0) listaDomande.append(crea('p', 'vuoto', 'Nessuna domanda trovata.'));
}

function riempiFiltro() {
  filtro.append(new Option('Tutte le categorie', ''));
  for (const c of categorie) filtro.append(new Option(c.title, c.id));
  filtro.append(new Option('Conversazioni in più turni', 'scenari'));
}

function apriPannello() {
  pannello.classList.add('aperto');
  overlay.hidden = false;
  btnDomande.setAttribute('aria-expanded', 'true');
}

function chiudiPannello() {
  pannello.classList.remove('aperto');
  overlay.hidden = true;
  btnDomande.setAttribute('aria-expanded', 'false');
}

function ridimensiona() {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 160) + 'px';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  invia(input.value);
});
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    invia(input.value);
  }
});
input.addEventListener('input', ridimensiona);
btnStop.addEventListener('click', () => controller?.abort());
btnNuova.addEventListener('click', nuovaChat);
btnDomande.addEventListener('click', apriPannello);
overlay.addEventListener('click', chiudiPannello);
cerca.addEventListener('input', aggiornaLista);
filtro.addEventListener('change', aggiornaLista);

riempiFiltro();
aggiornaLista();
mostraBenvenuto();
