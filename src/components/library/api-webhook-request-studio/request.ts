const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'] as const;
type Method = (typeof methods)[number];
type Transport = 'sandbox' | 'live';

type RequestDraft = {
  method: Method;
  endpoint: string;
  query: string;
  headers: string;
  body: string;
  secret: string;
};

type StudioResponse = {
  status: number;
  statusText: string;
  elapsed: number;
  headers: [string, string][];
  body: string;
  truncated: boolean;
};

const responseLimit = 256 * 1024;

function parsePairs(value: string, separator: string, label: string): [string, string][] {
  return value.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return [];
    const split = line.indexOf(separator);
    const key = line.slice(0, split).trim();
    if (split < 1 || !key) {
      throw new Error(`${label} line ${index + 1} needs a name followed by "${separator}".`);
    }
    return [[key, line.slice(split + 1).trim()]];
  });
}

function resolveEndpoint(template: string, definitions: string) {
  const variables = new Map(parsePairs(definitions, '=', 'Variable'));
  const address = template.trim();
  const endpoint = address.replace(/\{\{([A-Za-z_][\w-]*)\}\}/g, (_, name: string) => {
    const value = variables.get(name);
    if (!value) throw new Error(`Set a value for {{${name}}} in Variables before sending.`);
    return value;
  });
  if (endpoint.includes('{{') || endpoint.includes('}}')) {
    throw new Error('Use {{NAME}} for URL variables.');
  }
  return endpoint;
}

async function prepareRequest(draft: RequestDraft, webhook: boolean) {
  let url: URL;
  try {
    url = new URL(draft.endpoint.trim());
  } catch {
    throw new Error('Enter a complete HTTP or HTTPS URL, or use a variable that resolves to one.');
  }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('Use an HTTP or HTTPS URL without embedded credentials.');
  }
  url.hash = '';
  for (const [key, value] of parsePairs(draft.query, '=', 'Query')) {
    url.searchParams.append(key, value);
  }

  const headers = new Headers(parsePairs(draft.headers, ':', 'Header'));
  const body =
    draft.method === 'GET' || draft.method === 'HEAD' ? undefined : draft.body || undefined;
  if (body && /(?:\/|\+)json\b/i.test(headers.get('content-type') ?? '')) {
    try {
      JSON.parse(body);
    } catch {
      throw new Error('The request body contains invalid JSON.');
    }
  }

  if (webhook && body && draft.secret) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(draft.secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign'],
    );
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(body));
    const hex = Array.from(new Uint8Array(signature), (byte) =>
      byte.toString(16).padStart(2, '0'),
    ).join('');
    headers.set('X-Webhook-Signature', `sha256=${hex}`);
  }

  return { url, method: draft.method, headers, body };
}

async function readResponse(response: Response) {
  if (!response.body) return { body: '', truncated: false };
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let remaining = responseLimit;
  let body = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) return { body: body + decoder.decode(), truncated: false };
      body += decoder.decode(value.subarray(0, remaining), { stream: true });
      if (value.byteLength > remaining) {
        void reader.cancel().catch(() => {});
        return { body: body + decoder.decode(), truncated: true };
      }
      remaining -= value.byteLength;
    }
  } finally {
    reader.releaseLock();
  }
}

async function runRequest(
  request: Awaited<ReturnType<typeof prepareRequest>>,
  transport: Transport,
  webhook: boolean,
  signal: AbortSignal,
): Promise<StudioResponse> {
  const start = performance.now();
  const { url, method, headers, body } = request;
  if (transport === 'sandbox') {
    signal.throwIfAborted();
    const status = webhook ? 202 : method === 'POST' ? 201 : method === 'DELETE' ? 204 : 200;
    const statusText = { 200: 'OK', 201: 'Created', 202: 'Accepted', 204: 'No Content' }[status];
    return {
      status,
      statusText,
      elapsed: Math.round(performance.now() - start),
      headers: status === 204 ? [] : [['content-type', 'application/json']],
      body:
        method === 'HEAD' || status === 204
          ? ''
          : JSON.stringify({
              sandbox: true,
              [webhook ? 'accepted' : 'ok']: true,
              request: {
                method,
                path: url.pathname,
                queryKeys: Array.from(url.searchParams.keys()),
                headerNames: Array.from(headers.keys()),
                bodyBytes: new TextEncoder().encode(body ?? '').byteLength,
                ...(webhook && { signed: headers.has('x-webhook-signature') }),
              },
            }),
      truncated: false,
    };
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body,
      signal,
      credentials: 'omit',
      redirect: 'error',
    });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error(
      'The browser could not reach this endpoint. Check its URL, CORS policy, and redirects.',
    );
  }
  const content = await readResponse(response);
  return {
    status: response.status,
    statusText: response.statusText,
    elapsed: Math.round(performance.now() - start),
    headers: Array.from(response.headers.entries()),
    ...content,
  };
}

function formatBody(body: string) {
  try {
    return JSON.stringify(JSON.parse(body), null, 2);
  } catch {
    return body;
  }
}

export {
  formatBody,
  type Method,
  methods,
  prepareRequest,
  type RequestDraft,
  resolveEndpoint,
  runRequest,
  type StudioResponse,
  type Transport,
};
