"""
nb per avviare  uvicorn server:app --reload --port 8000
"""

import json
import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from google.genai import Client
from pydantic import BaseModel

import assistente_laurea as assistente

# .env sta nella cartella main
load_dotenv(Path(__file__).resolve().parent.parent / '.env')

app = FastAPI(title='Assistente Laurea')
_client = None


def get_client():
  global _client
  if _client is None:
    api_key = os.environ.get('GEMINI_API_KEY')
    if not api_key:
      raise RuntimeError(
          'Manca GEMINI_API_KEY. Crea il file .env partendo da .env.example.'
      )
    #nb le interactions api e il modello gemini-flash-lite-latest sono
    # disponibili solo sulla versione v1beta (le nuove versioni della libreria V1  collab non la usava) 
    _client = Client(api_key=api_key, http_options={'api_version': 'v1beta'})
  return _client


class Domanda(BaseModel):
  message: str
  previous_interaction_id: str = ''


def evento(dati):
  return f'data: {json.dumps(dati, ensure_ascii=False, default=str)}\n\n'


def messaggio_errore(e):
  testo = str(e)
  if 'GEMINI_API_KEY' in testo:
    return testo
  if 'API key not valid' in testo or 'API_KEY_INVALID' in testo:
    return 'La chiave API non e\' valida. Controlla GEMINI_API_KEY nel file .env.'
  if '429' in testo or 'RESOURCE_EXHAUSTED' in testo:
    return 'Troppe richieste in poco tempo, riprova tra qualche secondo.'
  return f'Errore: {testo}'


@app.get('/api/health')
def health():
  return {
      'ok': True,
      'model': assistente.MODEL,
      'api_key': bool(os.environ.get('GEMINI_API_KEY')),
  }


@app.post('/api/chat')
def chat(domanda: Domanda):
  messaggio = domanda.message.strip()
  if not messaggio:
    raise HTTPException(400, 'Messaggio vuoto')

  def stream():
    try:
      client = get_client()
      yield evento({'type': 'status', 'message': 'Sto pensando...'})
      for passo in assistente.send(
          client, messaggio, domanda.previous_interaction_id
      ):
        yield evento(passo)
    except Exception as e:
      print('Errore durante la risposta:', repr(e))
      yield evento({'type': 'error', 'message': messaggio_errore(e)})

  # FastAPI esegue i generatori normali in un thread separato cosi non mi faccio bloccare le chiamate sincrone
  return StreamingResponse(
      stream(),
      media_type='text/event-stream',
      headers={'Cache-Control': 'no-cache', 'X-Accel-Buffering': 'no'},
  )


# frontend compilato
dist = Path(__file__).resolve().parent.parent / 'frontend' / 'dist'
if dist.exists():
  app.mount('/assets', StaticFiles(directory=dist / 'assets'), name='assets')

  @app.get('/')
  def index():
    return FileResponse(dist / 'index.html')
