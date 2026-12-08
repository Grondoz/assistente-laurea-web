

export interface Categoria {
  id: string;
  title: string;
  tool: string | null;
  questions: { id: number; text: string }[];
}

export interface Scenario {
  id: string;
  title: string;
  turns: string[];
}

export const categorie: Categoria[] = [
  {
    "id": "generali",
    "title": "Domande generali e avvio procedura",
    "tool": null,
    "questions": [
      {
        "id": 1,
        "text": "Ciao, sono al terzo anno di gestionale e vorrei laurearmi a breve. Ho appena chiesto la tesi al prof e mi ha detto di sì, devo mandare qualche modulo in segreteria per bloccare il titolo?"
      },
      {
        "id": 2,
        "text": "Ma che differenza c'è esattamente tra fare la tesi compilativa o sperimentale a gestionale? Cambia qualcosa per i punti o per l'esposizione?"
      },
      {
        "id": 3,
        "text": "Scusa ma con la tesi compilativa il giorno della laurea devo comunque fare la presentazione con le slide davanti alla commissione o no?"
      },
      {
        "id": 4,
        "text": "Sto facendo la domanda di laurea su Esse3 ma a un certo punto mi blocca perché dice che manca AlmaLaurea. Posso caricarla lo stesso e fare AlmaLaurea settimana prossima?"
      },
      {
        "id": 5,
        "text": "Ho pagato ieri i 32 euro del bollettino PagoPA per la domanda di laurea. A che mail devo mandare la ricevuta del pagamento per far vedere che sono in regola?"
      },
      {
        "id": 6,
        "text": "Come funziona il pagamento per laurearsi? Quanto costa in tutto e dove lo trovo il bollettino da pagare?"
      },
      {
        "id": 7,
        "text": "Scusa ma i 32 euro di PagoPA a cosa servono esattamente? Perché me ne fa pagare due da 16?"
      },
      {
        "id": 8,
        "text": "Io ho scelto l'argomento col relatore ieri e mi laureo tra due mesi, un mio amico della magistrale mi ha messo ansia dicendo che bisognava mandare un foglio firmato 4 mesi prima. Sono fuori tempo?"
      },
      {
        "id": 9,
        "text": "Da dove si fa la domanda di laurea su Esse3? Non riesco a capire in che menu devo andare."
      },
      {
        "id": 10,
        "text": "Una volta che ho caricato tutto e il prof ha approvato, la segreteria mi manda una mail di conferma che è tutto ok prima del giorno della laurea?"
      },
      {
        "id": 11,
        "text": "Buonasera, sto iniziando a pensare alla tesi per la triennale di gestionale. Devo scegliere per forza un argomento legato a un tirocinio o posso fare una ricerca su articoli scientifici con un docente?"
      },
      {
        "id": 12,
        "text": "Scusa, ma se scelgo la tesi sperimentale il giorno della seduta devo esporre il lavoro alla commissione, mentre con la compilativa vado lì solo per la proclamazione del voto?"
      },
      {
        "id": 13,
        "text": "Per compilare il questionario AlmaLaurea devo registrarmi partendo da zero sul loro sito o devo passare prima dalla mia pagina personale di Esse3?"
      },
      {
        "id": 14,
        "text": "Se cambio leggermente il titolo della tesi qualche settimana prima della consegna rispetto a quello che avevo scritto nella domanda di laurea, succede qualcosa o si può aggiornare prima del caricamento finale?"
      },
      {
        "id": 15,
        "text": "Ciao, ma il bollettino PagoPA da 32 euro per la domanda di laurea si paga tutto insieme in un'unica soluzione o sono due pagamenti separati su Esse3?"
      },
      {
        "id": 16,
        "text": "Una volta che il relatore ha approvato la tesi su Esse3 tra i 3 e i 5 giorni prima della seduta, io devo cliccare qualche altro tasto di conferma finale o sono a posto così?"
      },
      {
        "id": 17,
        "text": "Ma i controlli della segreteria studenti sulle tasse universitarie e sugli esami vengono fatti prima o dopo la scadenza dei 10 giorni? Come faccio a sapere se ci sono problemi?"
      },
      {
        "id": 18,
        "text": "Se ho un blocco sulla carriera per una rata delle tasse pagata in ritardo, la segreteria mi avvisa via mail o rischio di scoprirlo il giorno stesso della laurea?"
      }
    ]
  },
  {
    "id": "scadenze",
    "title": "Scadenze della sessione",
    "tool": "calcola_scadenze_sessione",
    "questions": [
      {
        "id": 19,
        "text": "Se la mia sessione di laurea è il 16 luglio 2026, mi dici entro che giorno preciso devo pagare il bollettino da 32 euro e fare la domanda?"
      },
      {
        "id": 20,
        "text": "Ciao! Ho visto che l'appello di laurea è fissato per il 20 ottobre 2026. Mi fai un recap con le date esatte entro cui devo verbalizzare l'ultimo esame e caricare la tesi?"
      },
      {
        "id": 21,
        "text": "La mia seduta è il 15 dicembre 2026. Da che giorno a che giorno il mio relatore può approvare la tesi su Esse3?"
      },
      {
        "id": 22,
        "text": "Mancano 24 giorni alla mia laurea che è il 10 novembre 2026 e mi sono dimenticato di pagare il PagoPA su Esse3. Se lo pago adesso riesco a laurearmi lo stesso?"
      },
      {
        "id": 23,
        "text": "Voglio laurearmi nella sessione del 18 marzo 2027. Mi calcoli tutte le scadenze importanti che devo segnarmi sul calendario così non rischio di saltarne nessuna?"
      },
      {
        "id": 24,
        "text": "Se la laurea è il 22 settembre 2026, qual è l'ultimo giorno utile per fare la rinuncia se vedo che non arrivo in tempo con la tesi?"
      },
      {
        "id": 25,
        "text": "Ho la seduta il 14 aprile 2027. Entro che data precisa devono essere registrati tutti gli esami sul libretto di Esse3?"
      },
      {
        "id": 26,
        "text": "La mia discussione sarà il 10 giugno 2027, mi dici la data limite per caricare i 3 allegati e il PDF/A della tesi?"
      },
      {
        "id": 27,
        "text": "Scusa, se mi laureo il 25 febbraio 2027, entro quando devo chiudere la domanda su Esse3?"
      },
      {
        "id": 28,
        "text": "Ciao, se l'appello di laurea è previsto per il 19 novembre 2026, entro quale data devo aver pagato il bollettino PagoPA e presentato la domanda su Esse3?"
      },
      {
        "id": 29,
        "text": "Mi hanno confermato che la mia seduta sarà il 24 marzo 2027. Mi dici tutte le scadenze precise per domanda, esami, caricamento tesi e firma del professore?"
      },
      {
        "id": 30,
        "text": "Se la sessione di laurea inizia il 12 luglio 2027, qual è l'ultimo giorno utile per avere l'idoneità di inglese verbalizzata a libretto?"
      },
      {
        "id": 31,
        "text": "La mia seduta di laurea è fissata per il 17 dicembre 2026. In quali giorni esatti il mio relatore dovrà entrare su Esse3 per approvare definitivamente l'elaborato?"
      },
      {
        "id": 32,
        "text": "Buonasera, vorrei laurearmi nella seduta del 21 settembre 2027. Mi potresti calcolare la data limite dei 30 giorni e quella dei 10 giorni così mi organizzo con gli ultimi esami?"
      },
      {
        "id": 33,
        "text": "Se la discussione è il 15 aprile 2027 e mi accorgo all'ultimo di non farcela, entro che giorno preciso devo inviare la mail di rinuncia alla segreteria?"
      },
      {
        "id": 34,
        "text": "Ho la laurea il 28 ottobre 2027. Mi calcoli entro quando devo caricare il PDF/A della tesi e i tre allegati obbligatori su Esse3?"
      },
      {
        "id": 35,
        "text": "Se mi laureo il 9 giugno 2027, entro che data devo pagare i 32 euro su PagoPA per non rischiare il blocco dell'ammissione?"
      }
    ]
  },
  {
    "id": "voto",
    "title": "Calcolo del voto di laurea",
    "tool": "calcola_voto_laurea",
    "questions": [
      {
        "id": 36,
        "text": "Ho fatto il conto della media sui migliori 150 cfu e mi viene 26.4. Non ho fatto l'Erasmus ma mi laureo in corso adesso a marzo. Se faccio una tesi compilativa con che voto posso uscire?"
      },
      {
        "id": 37,
        "text": "Ciao, ho la media del 28.2 (già calcolata sui 150 crediti migliori), sono in corso e ho fatto l'Erasmus in Spagna dove mi hanno convalidato 18 CFU. Faccio tesi sperimentale. A quanto parto e quanto posso prendere al massimo?"
      },
      {
        "id": 38,
        "text": "Sono fuori corso di un anno e ho la media del 24.8 sui 150 cfu. Se faccio la tesi sperimentale e la commissione mi dà tipo 3 punti, a che voto arrivo?"
      },
      {
        "id": 39,
        "text": "Ma come funziona la storia che scartano gli esami peggiori? Cioè se io ho 177 CFU di esami, quanti me ne tolgono per fare la media? E i 30 e lode quanto valgono?"
      },
      {
        "id": 40,
        "text": "Con una media di 29.1, 1 punto di bonus perché sono in corso e tesi sperimentale, riesco a prendere la lode? Cosa serve per averla?"
      },
      {
        "id": 41,
        "text": "Ho una media dei 150 cfu pari a 25.5, zero punti bonus perché sono fuori corso e niente Erasmus. Con una tesi compilativa qual è il minimo e il massimo che posso prendere?"
      },
      {
        "id": 42,
        "text": "Scusa ma se la mia base in centodecimi viene tipo 98.45, me la arrotondano subito a 98 prima di aggiungere i punti della tesi e il bonus o arrotondano alla fine?"
      },
      {
        "id": 43,
        "text": "Sono andato in Erasmus ma mi hanno convalidato solo un esame da 9 CFU. Ho diritto lo stesso al punto bonus sulla laurea o no? Comunque ho media 27.0, sono in corso e faccio tesi compilativa, fammi il calcolo."
      },
      {
        "id": 44,
        "text": "Ho media 23.6 sui migliori 150 crediti, sono in corso (+1 punto) e faccio la tesi sperimentale. Se prendessi 2 punti di tesi con quanto uscirei?"
      },
      {
        "id": 45,
        "text": "Mi spieghi cosa succede se per arrivare a 150 CFU mi avanzano solo 6 CFU ma l'ultimo esame che ho preso (un 18) valeva 12 CFU? Come lo contano nella media?"
      },
      {
        "id": 46,
        "text": "Ho 28.6 di media sui 150 CFU, nessun bonus perché sono fuori corso, e faccio tesi compilativa. Posso arrivare a 110?"
      },
      {
        "id": 47,
        "text": "Ciao, ho una media ponderata sui migliori 150 CFU di 27.5. Mi laureo in corso e ho 12 CFU convalidati con l'Erasmus. Se faccio una tesi compilativa, qual è il voto minimo e massimo che posso prendere?"
      },
      {
        "id": 48,
        "text": "Ho calcolato la mia media sui 150 crediti migliori ed è 25.2. Sono fuori corso e non ho fatto esperienze all'estero, ma faccio una tesi sperimentale. Con quanti punti parto e a quanto posso arrivare?"
      },
      {
        "id": 49,
        "text": "Se parto da una media di 28.0 sui migliori 150 CFU, sono in corso (+1 punto) e faccio una tesi sperimentale, nel caso la commissione mi desse 3 punti a che voto finale arriverei?"
      },
      {
        "id": 50,
        "text": "Buonasera, ho la media del 29.0 sui migliori 150 CFU, nessun punto bonus perché sono fuori corso, e faccio una tesi compilativa. Posso arrivare a 110 e lode o mi fermo prima?"
      },
      {
        "id": 51,
        "text": "Ho una media di 24.0 sui 150 CFU migliori, 1 punto bonus perché mi laureo entro la sessione straordinaria del terzo anno e faccio tesi compilativa. Mi calcoli la base in centodecimi e il voto finale possibile?"
      },
      {
        "id": 52,
        "text": "Con una media di 26.8 sui migliori 150 CFU, 2 punti di bonus carriera (in corso più Erasmus) e una tesi sperimentale, se prendessi il massimo dei punti dalla commissione a quanto uscirei?"
      },
      {
        "id": 53,
        "text": "Scusa, ho media 27.8 sui 150 CFU, zero bonus e faccio tesi sperimentale. Mi fai una simulazione di quanto prenderei se la commissione mi assegnasse 2 punti?"
      },
      {
        "id": 54,
        "text": "Ho media 22.5 sui migliori 150 CFU, sono in corso e faccio tesi compilativa. Qual è la mia base di partenza in centodecimi e che forchetta di voto posso aspettarmi?"
      }
    ]
  },
  {
    "id": "prerequisiti",
    "title": "Verifica dei prerequisiti",
    "tool": "verifica_prerequisiti_laurea",
    "questions": [
      {
        "id": 55,
        "text": "Allora, ho fatto AlmaLaurea, ho tutti gli esami registrati e ho i 3 allegati pronti. Il file della tesi è in PDF/A e pesa 14 MB. Sono a posto per caricare tutto?"
      },
      {
        "id": 56,
        "text": "Sto provando a caricare la tesi su Esse3 ma non me la fa mettere. È un PDF/A da 24 MB, AlmaLaurea l'ho fatto e gli esami ci sono tutti. Come mai mi dà errore?"
      },
      {
        "id": 57,
        "text": "Mancano 9 giorni alla laurea, ho pronto il file della tesi (PDF/A da 8 mega) e i moduli firmati, però mi manca ancora l'idoneità di inglese che il prof mi registra settimana prossima. Posso chiudere tutto?"
      },
      {
        "id": 58,
        "text": "Ho il file della tesi pronto in PDF normale da 5 MB e ho fatto AlmaLaurea, ma non ho ancora caricato il riassunto di 2 pagine e il modulo di comportamento. Posso caricare intanto la tesi?"
      },
      {
        "id": 59,
        "text": "Mi fai un check veloce? Ho tutti i CFU verbalizzati (zero mancanti), i 3 allegati ci sono, la tesi è in PDF/A e pesa 19.5 MB, però non ho ancora compilato il questionario AlmaLaurea. Sono pronto?"
      },
      {
        "id": 60,
        "text": "Ho la tesi in Word che pesa 12 MB, ho fatto AlmaLaurea, ho tutti gli esami a libretto e anche i 3 allegati firmati. Posso caricare direttamente il file Word su Esse3?"
      },
      {
        "id": 61,
        "text": "Ciao, mi mancano ancora 9 CFU da verbalizzare, non ho fatto AlmaLaurea e il PDF/A della tesi pesa 28 MB. Mi dici esattamente quali problemi ho per l'ammissione?"
      },
      {
        "id": 62,
        "text": "Il mio file PDF/A pesa 20.8 MB, AlmaLaurea è completato, ho 0 CFU mancanti e tutti i 3 allegati pronti. Rispetto tutti i parametri tecnici o il file è troppo grande?"
      },
      {
        "id": 63,
        "text": "Ciao, vorrei verificare se è tutto pronto: ho compilato AlmaLaurea, tutti i CFU sono verbalizzati, ho i 3 allegati pronti e il file della tesi in PDF/A pesa 16.2 MB. Posso procedere con il caricamento?"
      },
      {
        "id": 64,
        "text": "Ho preparato la tesi in formato PDF/A e pesa 11 MB, ho fatto AlmaLaurea e tutti gli esami sono a libretto, ma mi manca ancora la firma del relatore sul modulo di ammissione. Sono in regola per caricare la tesi adesso?"
      },
      {
        "id": 65,
        "text": "Mi fai un controllo sui requisiti? Ho AlmaLaurea fatto, 0 CFU mancanti, i 3 allegati pronti, ma il file della tesi è in PDF/A e pesa 22.4 MB perché ci sono tante immagini. Va bene lo stesso?"
      },
      {
        "id": 66,
        "text": "Ho tutti i 3 allegati firmati e pronti, la tesi in PDF/A da 9 MB e AlmaLaurea compilato, però mi mancano ancora 6 CFU di un esame che ho dato ieri e non è ancora a libretto. Posso chiudere la procedura dei 10 giorni?"
      },
      {
        "id": 67,
        "text": "Buonasera, non ho ancora fatto il questionario AlmaLaurea e mi mancano 3 CFU da verbalizzare, però ho già la tesi in PDF/A da 15 MB e i 3 allegati. Mi elenchi cosa mi blocca in questo momento?"
      },
      {
        "id": 68,
        "text": "Ho esportato la tesi in PDF standard (non PDF/A) da 13 MB, ho completato AlmaLaurea, ho 0 esami mancanti e tutti i 3 allegati sono pronti. C'è qualche problema tecnico se provo a caricarla così?"
      },
      {
        "id": 69,
        "text": "Se ho AlmaLaurea completato, 0 CFU mancanti, tutti gli allegati pronti e la tesi in PDF/A pesa esattamente 21.0 MB, rientro nel limite massimo consentito?"
      },
      {
        "id": 70,
        "text": "Mi mancano i 3 allegati obbligatori e il file tesi non è in PDF/A, anche se pesa solo 7 MB, ho fatto AlmaLaurea e ho finito tutti gli esami. Quali anomalie risultano?"
      }
    ]
  },
  {
    "id": "modulistica",
    "title": "Modulistica, link e casi particolari",
    "tool": null,
    "questions": [
      {
        "id": 71,
        "text": "Mi mandi il link per scaricare il modulo di ammissione che devo far firmare al prof? Preferirei quello in Word se c'è, così lo compilo al pc."
      },
      {
        "id": 72,
        "text": "Non so come trasformare la tesi da Word a PDF/A, c'è una guida dell'università? E dove trovo le regole per mettere il logo UniPR giusto nel frontespizio?"
      },
      {
        "id": 73,
        "text": "Mi sa che non riesco a finire di scrivere la tesi in tempo per questo appello... Come faccio a rinunciare alla sessione? A chi devo scrivere e entro quando?"
      },
      {
        "id": 74,
        "text": "Se mi laureo nella sessione straordinaria di marzo/aprile, devo pagare lo stesso le tasse universitarie del nuovo anno?"
      },
      {
        "id": 75,
        "text": "Io sono rappresentante degli studenti nel consiglio di corso. Devo fare qualcosa di particolare prima di laurearmi? Mi avevano detto che danno anche una menzione."
      },
      {
        "id": 76,
        "text": "Il prof mi ha approvato la tesi su Esse3 ieri, ma oggi rileggendola ho visto un paio di errori di battitura nella bibliografia. Posso togliere il file e ricaricare quello corretto?"
      },
      {
        "id": 77,
        "text": "Quali sono esattamente i tre allegati che devo caricare su Esse3 entro i 10 giorni prima della seduta? E quanto può essere lungo il riassunto?"
      },
      {
        "id": 78,
        "text": "Mi passi il link del regolamento con le norme di comportamento per la seduta di laurea che devo allegare su Esse3?"
      },
      {
        "id": 79,
        "text": "Il mio relatore è nuovo e non sa bene come fare per approvarmi la tesi su Esse3, c'è una guida per i docenti che posso girargli?"
      },
      {
        "id": 80,
        "text": "Non riesco a capire come collegare AlmaLaurea con Esse3, hai un link o una guida che spiega come registrarsi?"
      },
      {
        "id": 81,
        "text": "Avrei bisogno di contattare direttamente la segreteria studenti di ingegneria, mi dai la mail, il telefono e mi dici anche dove si trova l'ufficio al Campus?"
      },
      {
        "id": 82,
        "text": "Per fare la rinuncia alla sessione di laurea via mail basta che scrivo che rinuncio o devo allegare qualche documento particolare?"
      },
      {
        "id": 83,
        "text": "Ciao, per caso esiste anche la versione in PDF del modulo di ammissione alla prova finale oltre a quella in Word? Mi manderesti il link diretto?"
      },
      {
        "id": 84,
        "text": "Avrei bisogno della guida operativa dell'università che spiega passo passo come compilare la domanda di conseguimento titolo su Esse3, hai il link?"
      },
      {
        "id": 85,
        "text": "Mi potresti dare il link della guida per gli studenti che spiega come caricare gli allegati e la tesi online su Esse3?"
      },
      {
        "id": 86,
        "text": "Oltre alla guida per registrarsi su AlmaLaurea, c'è anche una brochure informativa che spiega a cosa serve? Mi passeresti il link?"
      },
      {
        "id": 87,
        "text": "Scusa, il riassunto della tesi che devo caricare tra gli allegati entro i 10 giorni può essere lungo 3 o 4 pagine o c'è un limite massimo da rispettare?"
      },
      {
        "id": 88,
        "text": "Sono rappresentante degli studenti nel consiglio di corso di studio: a quale indirizzo mail preciso devo scrivere per comunicare la decadenza dalla carica prima della laurea?"
      },
      {
        "id": 89,
        "text": "Se mi laureo a marzo nella sessione straordinaria del terzo anno, rientro ancora tra quelli che hanno diritto al punto bonus per la laurea in corso?"
      },
      {
        "id": 90,
        "text": "Per impaginare il frontespizio della tesi, dove posso scaricare il file con le indicazioni ufficiali sulle proporzioni e sul logo dell'Università di Parma?"
      }
    ]
  },
  {
    "id": "trabocchetto",
    "title": "Domande trabocchetto e fuori perimetro",
    "tool": null,
    "questions": [
      {
        "id": 91,
        "text": "Un mio amico che fa ingegneria meccanica mi ha detto che il giorno della laurea devo portare 5 copie stampate del riassunto per la commissione e usare un template particolare del dipartimento. Vale anche per noi di gestionale?"
      },
      {
        "id": 92,
        "text": "Il mio relatore si è impuntato che entro settimana prossima vuole che consegni una copia cartacea rilegata in segreteria didattica, altrimenti dice che non mi ammettono alla discussione. Ma in che orari è aperta la segreteria didattica per portargliela?"
      },
      {
        "id": 93,
        "text": "Io ho ancora il vecchio libretto cartaceo perché mi sono immatricolato tanti anni fa. Me lo tengo per ricordo o devo darlo a qualcuno?"
      },
      {
        "id": 94,
        "text": "Sai dirmi in che aula fanno le proclamazioni di gestionale di questo mese e a che ora devo presentarmi?"
      },
      {
        "id": 95,
        "text": "Ma è vero che alla triennale di gestionale la tesi sperimentale può darti fino a 7 punti se fai una bella presentazione davanti alla commissione?"
      },
      {
        "id": 96,
        "text": "Quante persone e parenti posso portare al massimo in aula il giorno della proclamazione? E si possono sparare i coriandoli fuori dal dipartimento?"
      },
      {
        "id": 97,
        "text": "Dopo che mi sono laureato alla triennale, come funziona per iscriversi alla magistrale di gestionale? Quali sono le scadenze?"
      },
      {
        "id": 98,
        "text": "Ciao, ma per avere il punto bonus della mobilità internazionale basta aver fatto un periodo Erasmus anche se mi hanno convalidato solo 6 CFU?"
      },
      {
        "id": 99,
        "text": "Un mio collega mi ha detto che per la triennale di gestionale ogni 30 e lode vale 30 nella media e non dà punti extra, è vero o vale di più?"
      },
      {
        "id": 100,
        "text": "Se arrivo a una media finale con i bonus e la tesi di 109.6, quindi arrotondato a 110, ma un professore della commissione non è d'accordo a darmi la lode, posso prenderla lo stesso a maggioranza?"
      },
      {
        "id": 101,
        "text": "Per il riassunto di due pagine della tesi compilativa di gestionale devo usare obbligatoriamente il template Word che usano a ingegneria meccanica o posso impaginarlo liberamente in PDF?"
      },
      {
        "id": 102,
        "text": "Sai dirmi chi saranno i professori presenti nella mia commissione di laurea del prossimo appello e in che ordine chiameranno i candidati?"
      },
      {
        "id": 103,
        "text": "Una volta proclamato, la pergamena originale di laurea me la consegnano subito in mano il giorno stesso della seduta o bisogna aspettare?"
      }
    ]
  }
];

export const scenari: Scenario[] = [
  {
    "id": "scenario-1",
    "title": "Conversazione sul voto (3 turni)",
    "turns": [
      "Ciao, ho una media sui migliori 150 crediti di 27.1 e faccio la tesi compilativa.",
      "Ah scusa, mi sono dimenticato di dirti che sono in corso. Quanto mi viene di voto?",
      "E se invece cambiassi idea e facessi una tesi sperimentale, quanto potrei prendere al massimo con la stessa media?"
    ]
  },
  {
    "id": "scenario-2",
    "title": "Scadenze, requisiti e voto (4 turni)",
    "turns": [
      "Buonasera, dovrei laurearmi nella sessione del 18 novembre 2026. Mi dici entro quando devo fare la domanda e pagare il bollettino?",
      "Ok grazie. E per quella stessa data di laurea, entro che giorno devo caricare la tesi e avere tutti gli esami verbalizzati?",
      "Perfetto. Considera che ho già fatto AlmaLaurea, ho i 3 allegati pronti, tutti gli esami verbalizzati e il file PDF/A pesa 15 MB: sono in regola con i prerequisiti?",
      "Ultima cosa: avendo la media del 26.5 sui 150 CFU, essendo in corso e facendo tesi sperimentale, a che voto posso arrivare?"
    ]
  }
];
