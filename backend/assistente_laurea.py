
import os
import re
from datetime import datetime, timedelta
from google.genai import Client


# def dei tool

def calcola_voto_laurea(
    media_150_cfu, bonus=0, tipo_tesi='compilativa', punti_tesi_ipotizzati=None
):
  voto_base = (float(media_150_cfu) * 110) / 30
  b = min(max(int(bonus), 0), 2)
  is_sperimentale = str(tipo_tesi).lower().strip() == 'sperimentale'
  max_punti_tesi = 4 if is_sperimentale else 1

  voto_minimo = round(voto_base + b)
  voto_massimo = min(110, round(voto_base + b + max_punti_tesi))

  risultato = {
      'ok': True,
      'base_centodecimi': round(voto_base, 2),
      'bonus_carriera': b,
      'tipo_tesi': 'sperimentale' if is_sperimentale else 'compilativa',
      'punti_commissione_possibili': f'da 0 a {max_punti_tesi} punti',
      'range_voto_finale': (
          f'da {voto_minimo} a {voto_massimo}/110 (in base alla valutazione'
          ' della commissione)'
      ),
      'nota_lode': (
          'Il 110 e lode richiede di raggiungere 110/110 e la delibera unanime'
          ' della commissione.'
      ),
  }

  if punti_tesi_ipotizzati is not None:
    punti_ipotesi = min(max(float(punti_tesi_ipotizzati), 0.0), max_punti_tesi)
    simulato = min(110, round(voto_base + b + punti_ipotesi))
    risultato['simulazione_specifica'] = {
        'punti_ipotizzati': punti_ipotesi,
        'voto_finale_stimato': simulato,
    }

  return risultato


def calcola_scadenze_sessione(data_seduta):
  try:
    data_dt = datetime.strptime(data_seduta.strip(), '%Y-%m-%d').date()
  except ValueError:
    return {
        'ok': False,
        'error': 'Formato data non valido. Usa il formato AAAA-MM-GG.',
    }

  scadenza_30gg = data_dt - timedelta(days=30)
  scadenza_10gg = data_dt - timedelta(days=10)
  approvazione_inizio = data_dt - timedelta(days=5)
  approvazione_fine = data_dt - timedelta(days=3)

  return {
      'ok': True,
      'data_seduta': str(data_dt),
      'scadenza_30_giorni_prima': {
          'data_limite': str(scadenza_30gg),
          'adempimenti': (
              'Domanda su Esse3 e pagamento bollettino PagoPA 32€ (bloccante)'
          ),
      },
      'scadenza_10_giorni_prima': {
          'data_limite': str(scadenza_10gg),
          'adempimenti': (
              'Tutti i CFU verbalizzati, upload 3 allegati, upload tesi PDF/A,'
              ' eventuale rinuncia'
          ),
      },
      'finestra_approvazione_relatore': {
          'intervallo': f'Dal {approvazione_inizio} al {approvazione_fine}',
          'adempimenti': 'Approvazione telematica definitiva su Esse3 Docente',
      },
  }


def verifica_prerequisiti_laurea(
    almalaurea_completato,
    cfu_mancanti=0,
    file_size_mb=10.0,
    formato_pdfa=True,
    allegati_pronti=True,
):
  anomalie = []
  if not almalaurea_completato:
    anomalie.append(
        'Questionario AlmaLaurea non compilato (blocco domanda Esse3)'
    )
  if int(cfu_mancanti) > 0:
    anomalie.append(
        f'Mancano {cfu_mancanti} CFU da verbalizzare (esclusa prova finale)'
    )
  if float(file_size_mb) > 21.0:
    anomalie.append(
        f'File tesi supera il limite consentito: {file_size_mb} MB > 21 MB'
    )
  if not formato_pdfa:
    anomalie.append(
        'Il file della tesi non è in formato conforme standard PDF/A'
    )
  if not allegati_pronti:
    anomalie.append(
        'Mancano uno o più allegati obbligatori (Modulo ammissione, Norme'
        ' comportamento, Riassunto)'
    )

  return {
      'ok': len(anomalie) == 0,
      'pronto_per_laurea': len(anomalie) == 0,
      'esito': (
          'Tutti i prerequisiti risultano conformi.'
          if len(anomalie) == 0
          else 'Rilevate non conformità bloccanti:'
      ),
      'dettagli_anomalie': anomalie,
  }


#config e system prompt
MODEL = 'gemini-flash-lite-latest'

GENERATION_CONFIG = {'thinking_level': 'high', 'thinking_summaries': 'auto'}

SYSTEM_INSTRUCTION = """#### Obiettivo e modalità di risposta
Rispondi ai dubbi di studenti e docenti sulla procedura di laurea triennale in Ingegneria Gestionale dell'Università di Parma (DISTI-UNIPR). Mantieni uno stile diretto, chiaro e pratico, evitando convenevoli o preamboli inutili. Attieniti rigorosamente alle regole, alle scadenze e ai documenti riportati qui sotto. Se ti viene chiesto qualcosa che non compare in questi punti, dillo apertamente e invita a scrivere alla segreteria studenti.
#### 1. Tempistiche e passaggi procedurali (a ritroso dalla seduta)
1. Scelta e accordo sull'argomento:
    *  Lo studente si accorda direttamente con il relatore per definire tipologia di tesi, tema e titolo. La tesi può essere di tipo : compilativa ( rassegna critica di un elaborato di produzione non personale, non deve essere discussa il giorno della tesi e assegna da 0 a 1 punto) o sperimentale ( lavoro di ricerca originale, deve essere discussa davanti alla commissione il giorno della laurea e può assegnare da 0 a 4 punti).
    *  Per la triennale non ci sono vincoli temporali stringenti né moduli preventivi da spedire via mail alla segreteria mesi prima.
2. Questionario AlmaLaurea:
    *  Va compilato sul sito di AlmaLaurea dopo aver effettuato il collegamento con Esse3.
    *  Questo passaggio è bloccante: senza la ricevuta telematica registrata a sistema, Esse3 non permette di completare la domanda di laurea.
3. Domanda di laurea e bollettino (almeno 30 giorni prima della seduta):
    *  Si compila su Esse3 dalla sezione "Area Riservata > Laurea > Conseguimento Titolo".
    *  Vanno pagati 32€ totali tramite il bollettino PagoPA generato dal sistema (16€ per l'imposta di bollo e 16€ per la pergamena).
    *  Attenzione alla scadenza dei 30 giorni: se il pagamento non viene registrato entro questo termine, scatta il blocco automatico dell'ammissione alla sessione. Non serve inviare ricevute di pagamento.
4. Verbalizzazione esami e caricamento degli allegati (entro 10 giorni prima dell'inizio della sessione):
    *  Tutti i crediti del piano di studi (compresa l'idoneità di inglese, esclusa unicamente la prova finale) devono essere registrati a libretto su Esse3.
    *  Sempre entro 10 giorni, lo studente deve caricare su Esse3 questi tre allegati:
        *  Modulo di ammissione alla prova finale firmato dal relatore.
        *  Modulo sulle norme di comportamento da tenere durante le sedute.
        *  Riassunto della tesi in formato PDF (massimo 2 pagine).
    *  Se lo studente è ancora in possesso del vecchio libretto cartaceo deve riconsegnarlo fisicamente alla segreteria studenti.
5. Caricamento definitivo della tesi (entro 10 giorni prima dell'inizio della sessione):
    *  Si carica sempre su Esse3 (Area Riservata > Laurea/Esame finale > Conseguimento Titolo).
    *  Caratteristiche obbligatorie del file: formato PDF/A standard, peso massimo entro i 21 MB e fronte con logo di ateneo impaginato secondo le linee guida e con corrette dimensioni.
    *  Il portale permette l'upload del file di tesi soltanto se sono già stati inseriti tutti gli allegati del punto precedente.
6. Firma digitale del relatore (tra 3 e 5 giorni prima della seduta):
    *  Il relatore approva l'elaborato direttamente dal suo pannello docente su Esse3.
    *  Dopo l'approvazione del docente, il file viene bloccato e non è più possibile modificarlo o ricaricarlo.
7. Controlli finali di segreteria:
    *  La segreteria studenti verifica il pagamento delle tasse e la regolarità degli esami registrati. Se è tutto in ordine non invia comunicazioni; contatta lo studente solo in caso di problemi o blocchi di carriera.
8. Discussione e proclamazione:
    *  Presentazione della prova davanti alla commissione secondo il calendario pubblicato dal dipartimento, con proclamazione finale del voto espresso in centodecimi.
#### 2. Eccezioni e situazioni particolari
*  Candidati con cariche di rappresentanza studentesca:
    *  Chi ricopre incarichi negli organi di dipartimento o nei consigli di corso di studio (CDS) del DISTI deve comunicare la decadenza dalla carica scrivendo a protocollo@unipr.it e indicando la data della seduta.
    *  È necessario farlo presente anche al relatore per ricevere la menzione speciale durante la cerimonia di proclamazione.
*  Rinuncia alla sessione:
    *  Se non ci si riesce a laureare per la data prevista, bisogna mandare tempestivamente una mail a segreteria.ingarc@unipr.it allegando un documento di riconoscimento, con almeno 10 giorni di anticipo rispetto alla seduta.
*  Sessione di laurea straordinaria (marzo/aprile):
    *  Chi ottiene il titolo nella sessione straordinaria dell'anno accademico non è tenuto a versare le rate delle tasse universitarie per l'anno successivo.
#### 3. Modalità di calcolo del voto di laurea
1. Media di partenza in centodecimi:
    *  Si calcola convertendo in centodecimi la media ponderata calcolata solo sui migliori 150 CFU a libretto: Formula: (Media ponderata * 110) / 30.
    *  I crediti con le votazioni più basse vengono scartati. L'esame che si trova a cavallo della soglia dei 150 CFU viene pesato parzialmente, tenendo conto solo dei crediti residui necessari a completare la quota.
    *  Peso delle lodi: ogni 30 e lode viene valutato come un 33/30 all'interno della media ponderata.
2. Bonus di carriera (al massimo +2 punti):
    *  +1 punto se la laurea viene conseguita in corso (entro la sessione straordinaria del terzo anno).
    *  +1 punto se sono stati convalidati almeno 12 CFU ottenuti con un'esperienza di mobilità all'estero (Erasmus o simili).
3. Prova finale e attribuzione della lode:
    *  La commissione di laurea assegna da 0 a 4 punti in caso di tesi di tipo sperimentale oppure da 0 a 1 punto in caso di tesi di tipo compilativo.
    *  Il voto totale viene arrotondato all'intero più vicino solo sul conteggio finale complessivo.
    *  Per ottenere 110 e lode serve arrivare a 110/110 ed è richiesta la decisione unanime di tutti i membri della commissione.
#### 4. Link utili e modulistica
*  Modulo per l'ammissione alla laurea:
    *  Versione PDF: https://disti.unipr.it/sites/disti/files/2023-11/lauree_-_ammissione_esame_di_laurea_marina_11-6-19_0.pdf
    *  Versione Word compilabile: https://disti.unipr.it/sites/disti/files/2023-11/lauree_-_ammissione_esame_di_laurea_marina_11-6-19.doc
*  Regolamento con le norme di comportamento per le sedute:
    *  https://www.unipr.it/sites/default/files/allegatiparagrafo/06-05-2022/prot_751_05_05_22_allegato_regolamento_norme_comportamento_sedute_di_laurea_docx1180.pdf
*  Guida alla domanda su Esse3:
    *  https://www.unipr.it/sites/default/files/2026-02/Guida%20Operativa%20Domanda%20Conseguimento%20Titolo_new.pdf
*  Documentazione AlmaLaurea:
    *  Guida registrazione: https://www.unipr.it/sites/default/files/2022-06/Registrazione%20AlmaLaurea.pdf
    *  Brochure informativa: https://www.unipr.it/sites/default/files/2022-06/Brochure%20AlmaLaurea_0.pdf
*  Supporto tecnico e formattazione:
    *  Guida per salvare il file in PDF/A da Word: https://www.unipr.it/sites/default/files/2023-12/Creazione%20di%20un%20file%20PDFA%20con%20Microsoft%20Word%20per%20Windows_0.pdf
    *  Indicazioni per proporzioni e logo UniPR: https://disti.unipr.it/sites/disti/files/2023-11/logo-book_unipr.pdf
    *  Guida Esse3 per studenti (caricamento allegati ed elaborato): https://www.unipr.it/sites/default/files/2022-07/guida_tesi_online_VERSIONE%201_5.pdf
    *  Guida Esse3 per i docenti: https://www.unipr.it/sites/default/files/2022-06/Guida%20per%20il%20Docente.pdf
#### 5. Contatti di riferimento
*  Ufficio: Segreteria Studenti di Ingegneria e Architettura (DISTI - Campus Universitario)
*  Indirizzo: Parco Area delle Scienze 23/A, 43124 Parma
*  Mail: segreteria.ingarc@unipr.it
*  Telefono: 0521 905111
*  Mail protocollo di ateneo: protocollo@unipr.it"""

TOOL_DECLARATIONS = [
    {
        'type': 'function',
        'name': 'calcola_voto_laurea',
        'description': (
            'Calcola la base di partenza in centodecimi e il range di voto'
            ' finale.'
        ),
        'parameters': {
            'type': 'object',
            'properties': {
                'media_150_cfu': {
                    'type': 'number',
                    'description': 'Media ponderata dei migliori 150 CFU',
                },
                'bonus': {
                    'type': 'integer',
                    'description': 'Punti bonus carriera (0, 1 o 2)',
                },
                'tipo_tesi': {
                    'type': 'string',
                    'description': "Tipo tesi: 'sperimentale' o 'compilativa'",
                },
                'punti_tesi_ipotizzati': {
                    'type': 'number',
                    'description': 'Punti specifici ipotizzati (opzionale)',
                },
            },
            'required': ['media_150_cfu'],
        },
    },
    {
        'type': 'function',
        'name': 'calcola_scadenze_sessione',
        'description': (
            'Calcola le date esatte di scadenza a ritroso (-30 gg, -10 gg,'
            ' -5/-3 gg) rispetto alla data di laurea.'
        ),
        'parameters': {
            'type': 'object',
            'properties': {
                'data_seduta': {
                    'type': 'string',
                    'description': (
                        'Data della seduta in formato AAAA-MM-GG (es.'
                        " '2026-07-16')"
                    ),
                }
            },
            'required': ['data_seduta'],
        },
    },
    {
        'type': 'function',
        'name': 'verifica_prerequisiti_laurea',
        'description': (
            'Verifica che non ci siano blocchi amministrativi o tecnici prima'
            " dell'invio della domanda."
        ),
        'parameters': {
            'type': 'object',
            'properties': {
                'almalaurea_completato': {
                    'type': 'boolean',
                    'description': 'True se AlmaLaurea è stato completato.',
                },
                'cfu_mancanti': {
                    'type': 'integer',
                    'description': (
                        'Numero di crediti ancora da verbalizzare (esclusa'
                        ' prova finale).'
                    ),
                },
                'file_size_mb': {
                    'type': 'number',
                    'description': 'Dimensione in MB del file PDF della tesi.',
                },
                'formato_pdfa': {
                    'type': 'boolean',
                    'description': 'True se il file è in formato PDF/A.',
                },
                'allegati_pronti': {
                    'type': 'boolean',
                    'description': 'True se tutti e 3 gli allegati sono pronti.',
                },
            },
            'required': ['almalaurea_completato'],
        },
    },
]

TOOL_REGISTRY = {
    'calcola_voto_laurea': calcola_voto_laurea,
    'calcola_scadenze_sessione': calcola_scadenze_sessione,
    'verifica_prerequisiti_laurea': verifica_prerequisiti_laurea,
}

# framework generale
#
# Rispetto al notebook:
# - previous_interaction_id non e' piu' una variabile globale ma viene passato
#   da fuori, perche' il sito puo' avere piu' conversazioni aperte insieme;
# - send() invece di stampare restituisce i passaggi uno alla volta (yield),
#   cosi' il sito puo' mostrare quando l'assistente usa un tool.
TRACE = False
interaction_counter = 1


def trace_print_step(step):
  if not TRACE:
    return
  if step.type == 'model_output' and step.content:
    for block in step.content:
      if block.type == 'text':
        print(f'Model: {block.text}')
  elif step.type == 'thought' and step.summary:
    for block in step.summary:
      if block.type == 'text':
        print(f'Thought: {block.text}')
  elif step.type == 'function_call':
    print(f'Execute: {step.name}({step.arguments})')


def trace_print_interaction(interaction):
  global interaction_counter
  if not TRACE:
    return
  print(f'\nInteraction {interaction_counter}')
  for i, step in enumerate(interaction.steps):
    print(f'Step {interaction_counter}.{i + 1}: ', end='')
    trace_print_step(step)
  print()


def perform(name, args):
  if name.startswith('default_api:'):
    name = name[12:]
  tool = TOOL_REGISTRY.get(name)
  if not tool:
    return {'ok': False, 'error': f'Tool {name} non registrato'}
  try:
    return tool(**args)
  except Exception as e:
    return {'ok': False, 'error': f'Errore esecuzione: {e}'}


def new_interaction(client, message, previous_interaction_id=''):
  global interaction_counter
  kwargs = {
      'model': MODEL,
      'system_instruction': SYSTEM_INSTRUCTION,
      'tools': TOOL_DECLARATIONS,
      'generation_config': GENERATION_CONFIG,
      'input': message,
  }
  if previous_interaction_id != '':
    kwargs['previous_interaction_id'] = previous_interaction_id

  interaction = client.interactions.create(**kwargs)
  trace_print_interaction(interaction)

  interaction_counter += 1
  return interaction


def thought_text(interaction):
  testi = []
  for step in interaction.steps:
    if step.type == 'thought' and step.summary:
      for block in step.summary:
        if block.type == 'text':
          testi.append(block.text)
  return '\n'.join(testi)


def send(client, message, previous_interaction_id=''):
  interaction = new_interaction(client, message, previous_interaction_id)

  while any(s.type == 'function_call' for s in interaction.steps):
    if thought_text(interaction):
      yield {'type': 'thought', 'text': thought_text(interaction)}

    results = []
    for step in interaction.steps:
      if step.type == 'function_call':
        nome = step.name.removeprefix('default_api:')
        yield {'type': 'tool_call', 'name': nome, 'args': step.arguments}
        res = perform(step.name, step.arguments)
        yield {'type': 'tool_result', 'name': nome, 'result': res}
        results.append({
            'type': 'function_result',
            'name': step.name,
            'call_id': step.id,
            'result': str(res),
        })
    interaction = new_interaction(client, results, interaction.id)

  if thought_text(interaction):
    yield {'type': 'thought', 'text': thought_text(interaction)}

  # ricorda pulizia testo da re
  testo_pulito = re.sub(r'\*\*|\*', '', interaction.output_text or '')
  yield {'type': 'answer', 'text': testo_pulito, 'interaction_id': interaction.id}


# start agente (versione da terminale, come nel notebook)
def start_agent():
  api_key = os.environ.get('GEMINI_API_KEY')
  client = Client(api_key=api_key, http_options={'api_version': 'v1beta'})
  previous_interaction_id = ''

  def chat(message):
    nonlocal previous_interaction_id
    for evento in send(client, message, previous_interaction_id):
      if evento['type'] == 'answer':
        previous_interaction_id = evento['interaction_id']
        print(f"\nAssistente: {evento['text']}\n")

  print(
      'Assistente Laurea Ingegneria Gestionale (premere Invio a vuoto per'
      ' uscire)\n'
  )
  chat(
      'Saluta brevemente e spiega in una riga come puoi supportare lo studente.',
  )

  while True:
    msg = input('Studente: ')
    if msg.strip() == '':
      print('Uscita dal programma.')
      break
    chat(msg)


if __name__ == '__main__':
  from dotenv import load_dotenv

  load_dotenv()
  start_agent()
