import { validatedConversion } from './policy.js';
const origins = new Set(['https://frankfurtexpatservices.com', 'https://www.frankfurtexpatservices.com']);
export const createConversionHandler = ({ increment }) => async request => {
  const origin = request.headers.get('origin');
  if (!origins.has(origin)) return new Response(null, { status: 403 });
  const cors = {'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'content-type', 'Cache-Control': 'no-store'};
  const response = (status) => new Response(null, { status, headers: cors });
  if (request.method === 'OPTIONS') return response(204);
  if (request.method !== 'POST') return response(405);
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return response(415);
  let body;
  try {
    // Bound the request before parsing; no raw request or identifiers are logged.
    const reader = request.body?.getReader();
    if (!reader) return response(400);
    let size = 0, text = '';
    const decoder = new TextDecoder();
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1024) { await reader.cancel(); return response(413); }
      text += decoder.decode(value, {stream:true});
    }
    body = JSON.parse(text + decoder.decode());
  } catch { return response(400); }
  const event = validatedConversion(body);
  if (!event) return response(400);
  try { return response(await increment(event) ? 204 : 503); } catch { return response(503); }
};
