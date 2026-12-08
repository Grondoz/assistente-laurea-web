// Eventi che arrivano dal server Python, ricorda send () nel altra parte
export type Evento =
  | { type: 'status'; message: string }
  | { type: 'thought'; text: string }
  | { type: 'tool_call'; name: string; args: Record<string, unknown> }
  | { type: 'tool_result'; name: string; result: Record<string, unknown> }
  | { type: 'answer'; text: string; interaction_id: string }
  | { type: 'error'; message: string };

export async function inviaMessaggio(
  message: string,
  previousInteractionId: string,
  onEvento: (e: Evento) => void,
  signal: AbortSignal,
) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, previous_interaction_id: previousInteractionId }),
    signal,
  });
  if (!res.ok || !res.body) {
    throw new Error(`Il server ha risposto con errore ${res.status}`);
  }

  // la risposta qui è uno stream sse
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    const blocchi = buffer.split('\n\n');
    buffer = blocchi.pop() ?? '';
    for (const blocco of blocchi) {
      if (blocco.startsWith('data: ')) onEvento(JSON.parse(blocco.slice(6)));
    }
  }
}
