'use client';

import {
  ArrowUpRight,
  BookOpen,
  Braces,
  CircleAlert,
  History,
  Radio,
  Send,
  Square,
  Terminal,
  Webhook,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/library/badge';
import { Button } from '@/components/library/button';
import { CodeBlock, CodeBlockContent, CodeBlockCopyButton } from '@/components/library/code-block';
import { DvCheckSeal } from '@/components/library/dv-illustrations';
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
} from '@/components/library/empty-state';
import { Input } from '@/components/library/input';
import { InputGroup, InputGroupItem } from '@/components/library/input-group';
import { Label } from '@/components/library/label';
import {
  List,
  ListEmpty,
  ListHeader,
  ListItem,
  ListItemMeta,
  ListItems,
  ListTitle,
} from '@/components/library/list';
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
} from '@/components/library/popover';
import { Progress, ProgressLabel, ProgressTrack } from '@/components/library/progress';
import { Resizable, ResizableHandle, ResizablePanel } from '@/components/library/resizable';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/library/select';
import { Separator } from '@/components/library/separator';
import { Tabs, TabsList, TabsPanel, TabsTab, TabsTabLabel } from '@/components/library/tabs';
import { Textarea } from '@/components/library/textarea';
import {
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
} from '@/components/library/token-input';
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuList,
} from '@/components/library/trigger-menu';
import {
  formatBody,
  type Method,
  methods,
  prepareRequest,
  type RequestDraft,
  resolveEndpoint,
  runRequest,
  type StudioResponse,
  type Transport,
} from './request';

type Mode = 'api' | 'webhook';
type HistoryItem = {
  id: number;
  mode: Mode;
  transport: Transport;
  method: Method;
  status: number | null;
  elapsed: number;
};

type StudioDraft = Omit<RequestDraft, 'endpoint'> & {
  endpoint: TokenInputValue;
  variables: string;
};

function variableToken(name: string) {
  return { type: 'variable', value: name, label: `{{${name}}}` };
}

const methodColors = {
  GET: 'text-chart-2',
  POST: 'text-chart-3',
  PUT: 'text-chart-1',
  PATCH: 'text-chart-4',
  DELETE: 'text-chart-5',
  HEAD: 'text-muted-foreground',
  OPTIONS: 'text-foreground',
} satisfies Record<Method, string>;

const fakeStoreRequests = [
  { title: 'List products', path: '/products', query: 'limit=3' },
  { title: 'Get a product', path: '/products/1', query: '' },
  { title: 'Browse jewelry', path: '/products/category/jewelery', query: '' },
  { title: 'Get a cart', path: '/carts/1', query: '' },
] as const;

const initialDrafts: Record<Mode, StudioDraft> = {
  api: {
    method: 'GET',
    endpoint: [variableToken('BASE_URL'), fakeStoreRequests[0].path],
    variables: 'BASE_URL=https://fakestoreapi.com',
    query: fakeStoreRequests[0].query,
    headers: 'Accept: application/json',
    body: '{\n  "title": "Canvas tote",\n  "price": 24,\n  "description": "Everyday carry bag",\n  "category": "accessories"\n}',
    secret: '',
  },
  webhook: {
    method: 'POST',
    endpoint: [variableToken('BASE_URL'), '/webhooks/projects'],
    variables: 'BASE_URL=https://example.com',
    query: '',
    headers: 'Content-Type: application/json\nX-Webhook-Event: project.created',
    body: '{\n  "type": "project.created",\n  "data": { "id": "proj_1042", "name": "Studio launch" }\n}',
    secret: '',
  },
};

function ResponseInspector({
  response,
  transport,
}: {
  response: StudioResponse;
  transport: Transport;
}) {
  const [raw, setRaw] = useState(false);
  const formattedBody = raw || response.truncated ? response.body : formatBody(response.body);
  const contentType = response.headers.find(([name]) => name === 'content-type')?.[1];
  const language =
    !raw && !response.truncated && /(?:\/|\+)json\b/i.test(contentType ?? '') ? 'json' : 'text';

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Badge status={response.status < 400 ? 'success' : 'error'}>
          {response.status} {response.statusText}
        </Badge>
        <span className="text-muted-foreground tabular-nums">{response.elapsed} ms</span>
        <span className="text-muted-foreground tabular-nums">
          {new TextEncoder().encode(response.body).byteLength.toLocaleString()} B
          {response.truncated ? '+' : ''}
        </span>
        {transport === 'sandbox' && <Badge status="neutral">Simulated</Badge>}
      </div>
      <Tabs defaultValue="body" className="min-w-0">
        <TabsList variant="underline" size="sm" aria-label="Response views">
          <TabsTab value="body">
            <TabsTabLabel>Body</TabsTabLabel>
          </TabsTab>
          <TabsTab value="headers">
            <TabsTabLabel>Headers ({response.headers.length})</TabsTabLabel>
          </TabsTab>
        </TabsList>
        <TabsPanel value="body" className="pt-2">
          {response.body ? (
            <div className="grid gap-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  aria-pressed={raw}
                  onClick={() => setRaw(!raw)}
                >
                  <Braces aria-hidden="true" /> {raw ? 'Raw body' : 'Formatted body'}
                </Button>
                <CodeBlockCopyButton code={response.body} aria-label="Copy response body" />
              </div>
              <CodeBlock className="m-0 w-full max-w-none min-w-0 border-0 bg-transparent p-0 shadow-none">
                <CodeBlockContent
                  aria-label="Response body"
                  code={formattedBody}
                  language={language}
                  className="h-40 max-h-40"
                  lineNumbers={!raw}
                  wrap
                />
              </CodeBlock>
              {response.truncated && (
                <p className="m-0 text-xs text-muted-foreground">Showing the first 256 KiB.</p>
              )}
            </div>
          ) : (
            <p className="m-0 text-sm text-muted-foreground">This response has no body.</p>
          )}
        </TabsPanel>
        <TabsPanel value="headers" className="pt-2">
          {response.headers.length ? (
            <CodeBlock className="m-0 w-full max-w-none min-w-0 border-0 bg-transparent p-0 shadow-none">
              <CodeBlockContent
                aria-label="Response headers"
                code={response.headers.map(([name, value]) => `${name}: ${value}`).join('\n')}
                className="h-40 max-h-40"
                lineNumbers={false}
                wrap
              />
            </CodeBlock>
          ) : (
            <p className="m-0 text-sm text-muted-foreground">No response headers are available.</p>
          )}
        </TabsPanel>
      </Tabs>
    </>
  );
}

function ApiWebhookRequestStudio() {
  const studioRef = useRef<HTMLElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const [vertical, setVertical] = useState(true);

  useEffect(() => {
    const studio = studioRef.current;
    const split = splitRef.current;
    if (!studio || !split) return;

    function syncOrientation() {
      if (split)
        setVertical(getComputedStyle(split).getPropertyValue('--studio-wide').trim() !== '1');
    }

    syncOrientation();
    const observer = new ResizeObserver(syncOrientation);
    observer.observe(studio);
    return () => observer.disconnect();
  }, []);

  const [mode, setMode] = useState<Mode>('api');
  const [transports, setTransports] = useState<Record<Mode, Transport>>({
    api: 'live',
    webhook: 'sandbox',
  });
  const transport = transports[mode];
  const [drafts, setDrafts] = useState(initialDrafts);
  const [running, setRunning] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    id: number;
    transport: Transport;
    response: StudioResponse;
  }>();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const active = useRef<AbortController | null>(null);
  const sequence = useRef(0);
  const draft = drafts[mode];
  const webhook = mode === 'webhook';
  const variableNames = new Set(
    Array.from(draft.variables.matchAll(/^\s*([A-Za-z_][\w-]*)[ \t]*=/gm), ([, name]) => name),
  );
  const acceptsBody = draft.method !== 'GET' && draft.method !== 'HEAD';

  useEffect(
    () => () => {
      const controller = active.current;
      active.current = null;
      controller?.abort();
    },
    [],
  );

  function switchMode(next: Mode) {
    if (mode === next) return;
    setMode(next);
    setResult(undefined);
    setError('');
  }

  function updateDraft(patch: Partial<StudioDraft>) {
    setDrafts((current) => ({ ...current, [mode]: { ...current[mode], ...patch } }));
  }

  function loadStoreRequest(request: (typeof fakeStoreRequests)[number]) {
    updateDraft({
      ...initialDrafts.api,
      endpoint: [variableToken('BASE_URL'), request.path],
      query: request.query,
    });
    setTransports((current) => ({ ...current, api: 'live' }));
    setResult(undefined);
    setError('');
  }

  function addHistory(item: Omit<HistoryItem, 'id'>, id: number) {
    setHistory((current) => [{ ...item, id }, ...current].slice(0, 12));
  }

  async function send() {
    if (active.current) return;
    const controller = new AbortController();
    const id = ++sequence.current;
    const started = performance.now();
    const deadline = AbortSignal.timeout(20_000);
    const signal = AbortSignal.any([controller.signal, deadline]);
    let prepared = false;
    active.current = controller;
    setRunning(true);
    setError('');
    setResult(undefined);

    try {
      const template = draft.endpoint
        .map((part, index, parts) => {
          if (typeof part !== 'string') return part.label;
          // Token Input inserts a space after each chip; it is not part of the URL.
          return index > 0 && typeof parts[index - 1] !== 'string' ? part.replace(/^ /, '') : part;
        })
        .join('');
      const endpoint = resolveEndpoint(template, draft.variables);
      const request = await prepareRequest({ ...draft, endpoint }, webhook);
      signal.throwIfAborted();
      prepared = true;
      const response = await runRequest(request, transport, webhook, signal);
      if (active.current !== controller) return;
      setResult({ id, transport, response });
      addHistory(
        {
          mode,
          transport,
          method: draft.method,
          status: response.status,
          elapsed: response.elapsed,
        },
        id,
      );
    } catch (cause) {
      if (active.current !== controller) return;
      setError(
        deadline.aborted
          ? 'The request timed out.'
          : controller.signal.aborted
            ? 'Request cancelled.'
            : cause instanceof Error
              ? cause.message
              : 'The request failed.',
      );
      if (prepared)
        addHistory(
          {
            mode,
            transport,
            method: draft.method,
            status: null,
            elapsed: Math.round(performance.now() - started),
          },
          id,
        );
    } finally {
      if (active.current === controller) {
        active.current = null;
        setRunning(false);
      }
    }
  }

  return (
    <article
      ref={studioRef}
      data-slot="api-webhook-request-studio"
      className="@container grid w-full min-w-0 gap-4 p-2"
    >
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="grid min-w-0 gap-1">
          <h2 className="m-0 flex items-center gap-2 text-xl font-semibold tracking-tight">
            <Terminal aria-hidden="true" className="size-5 text-primary" />
            Request Studio
          </h2>
          <p className="m-0 text-sm text-muted-foreground">
            Build HTTP requests and test outbound webhook deliveries.
          </p>
        </div>
        <Popover>
          <PopoverTrigger size="sm" variant="tertiary">
            <History aria-hidden="true" /> History
          </PopoverTrigger>
          <PopoverContent align="end" mobileTitle="Run history">
            <List variant="plain" aria-label="Run history" className="gap-1">
              <ListHeader className="flex-row items-center justify-between gap-2 py-1">
                <ListTitle className="text-sm">Recent runs</ListTitle>
                <Button
                  type="button"
                  size="xs"
                  variant="ghost"
                  disabled={!history.length}
                  onClick={() => setHistory([])}
                >
                  Clear
                </Button>
              </ListHeader>
              {history.length ? (
                <div className="scroll-fade max-h-48 overflow-y-auto">
                  <ListItems>
                    {history.map((item) => (
                      <ListItem key={item.id} className="flex-wrap gap-x-2 gap-y-1 py-2 text-sm">
                        <span className={`font-mono font-semibold ${methodColors[item.method]}`}>
                          {item.method}
                        </span>
                        <span>
                          {item.mode === 'webhook' ? 'Webhook' : 'API'} ·{' '}
                          {item.transport === 'sandbox' ? 'Sandbox' : 'Live'}
                        </span>
                        <ListItemMeta className="ms-auto">
                          {item.status ?? 'Incomplete'} · {item.elapsed} ms
                        </ListItemMeta>
                      </ListItem>
                    ))}
                  </ListItems>
                </div>
              ) : (
                <ListEmpty className="py-4">Your requests will appear here.</ListEmpty>
              )}
            </List>
          </PopoverContent>
        </Popover>
      </header>
      <div className="grid min-w-0 content-start gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <fieldset className="m-0 flex min-w-0 flex-wrap gap-1 border-0 p-0">
            <legend className="sr-only">Request type</legend>
            <Button
              type="button"
              size="sm"
              variant={webhook ? 'ghost' : 'outline'}
              aria-pressed={!webhook}
              disabled={running}
              onClick={() => switchMode('api')}
            >
              <Terminal aria-hidden="true" /> API request
            </Button>
            <Button
              type="button"
              size="sm"
              variant={webhook ? 'outline' : 'ghost'}
              aria-pressed={webhook}
              disabled={running}
              onClick={() => switchMode('webhook')}
            >
              <Webhook aria-hidden="true" /> Webhook
            </Button>
          </fieldset>
          <div className="flex flex-wrap items-center gap-2">
            {!webhook && (
              <Popover>
                <PopoverTrigger size="sm" variant="ghost" disabled={running}>
                  <BookOpen aria-hidden="true" /> API directory
                </PopoverTrigger>
                <PopoverContent align="end" mobileTitle="API directory">
                  <List variant="plain" aria-label="Fake Store API directory" className="gap-1">
                    <ListHeader className="py-1">
                      <ListTitle className="text-sm">Fake Store API</ListTitle>
                    </ListHeader>
                    <ListItems divided={false}>
                      {fakeStoreRequests.map((request) => (
                        <ListItem key={request.path} className="p-0">
                          <PopoverClose
                            size="sm"
                            variant="ghost"
                            className="h-auto w-full min-w-0 justify-start gap-2 px-2.5 py-1.5 text-start hover:bg-transparent"
                            onClick={() => loadStoreRequest(request)}
                          >
                            <span className={`font-mono text-xs ${methodColors.GET}`}>GET</span>
                            <span className="grid min-w-0 gap-0.5">
                              <span>{request.title}</span>
                              <span className="font-mono text-xs text-muted-foreground wrap-anywhere">
                                {request.path}
                              </span>
                            </span>
                          </PopoverClose>
                        </ListItem>
                      ))}
                    </ListItems>
                  </List>
                </PopoverContent>
              </Popover>
            )}
            <Select
              value={transport}
              size="sm"
              disabled={running}
              onValueChange={(value) => {
                if (value === 'sandbox' || value === 'live') {
                  setTransports((current) => ({ ...current, [mode]: value }));
                }
              }}
            >
              <SelectTrigger aria-label="Delivery mode" className="w-auto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className={'*:text-nowrap'}>
                <SelectItem value="sandbox">Sandbox</SelectItem>
                <SelectItem value="live">Live delivery</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Separator />
        <Resizable
          ref={splitRef}
          aria-label="Request Studio panes"
          orientation={vertical ? 'vertical' : 'horizontal'}
          className="h-[clamp(32rem,80dvh,40rem)] overflow-visible rounded-none border-0 bg-transparent shadow-none @2xl:h-auto @2xl:[--studio-wide:1]"
        >
          <ResizablePanel
            defaultSize={55}
            minSize={48}
            maxSize={68}
            className="@max-2xl:scroll-fade @max-2xl:overflow-y-auto @max-2xl:overscroll-contain"
          >
            <form
              className="grid min-w-0 content-start gap-3 p-0.5 @2xl:pe-4"
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              <InputGroup size="sm" aria-label="Request address">
                <InputGroupItem>
                  <Select
                    value={draft.method}
                    size="sm"
                    disabled={running || webhook}
                    onValueChange={(value) => {
                      if (methods.includes(value as Method))
                        updateDraft({ method: value as Method });
                    }}
                  >
                    <SelectTrigger
                      aria-label="HTTP method"
                      className={`w-22 shrink-0 font-semibold ${methodColors[draft.method]}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {methods.map((method) => (
                        <SelectItem key={method} value={method}>
                          <span className={`font-semibold ${methodColors[method]}`}>{method}</span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </InputGroupItem>
                <InputGroupItem grow>
                  <TokenInput
                    size="sm"
                    value={draft.endpoint}
                    disabled={running}
                    onValueChange={(endpoint) => updateDraft({ endpoint })}
                    renderToken={(token) => (
                      <TokenInputToken
                        variant="soft"
                        status={variableNames.has(token.value) ? 'success' : 'neutral'}
                        className="align-middle"
                      >
                        {token.label}
                        <TokenInputTokenRemove />
                      </TokenInputToken>
                    )}
                  >
                    <TokenInputEditor
                      aria-label="Endpoint URL"
                      placeholder="Enter a URL"
                      data-input-group-control=""
                      className="min-w-0 content-center overflow-x-auto py-0 whitespace-pre"
                      inputMode="url"
                      spellCheck={false}
                      autoCapitalize="off"
                    />
                    <TriggerMenu
                      autoHighlight
                      triggers={[
                        {
                          char: '{{',
                          boundary: 'anywhere',
                          pattern: /[A-Za-z0-9_-]/,
                          items: Array.from(variableNames, (name) => ({
                            value: name,
                            label: name,
                          })),
                          insert: (item) => variableToken(item.value),
                        },
                      ]}
                    >
                      <TriggerMenuContent>
                        <TriggerMenuList />
                      </TriggerMenuContent>
                    </TriggerMenu>
                  </TokenInput>
                </InputGroupItem>
                <InputGroupItem>
                  {running ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => active.current?.abort()}
                    >
                      <Square aria-hidden="true" /> Cancel
                    </Button>
                  ) : (
                    <Button type="submit" size="sm">
                      {transport === 'live' ? (
                        <ArrowUpRight aria-hidden="true" />
                      ) : (
                        <Send aria-hidden="true" />
                      )}
                      <span className="md:block hidden">
                        {transport === 'live' ? 'Send live' : 'Send'}
                      </span>
                    </Button>
                  )}
                </InputGroupItem>
              </InputGroup>
              <Tabs
                key={`${mode}-${acceptsBody}`}
                defaultValue={acceptsBody ? 'body' : 'query'}
                className="min-w-0"
              >
                <TabsList size="sm" variant="underline" aria-label="Request settings">
                  <TabsTab value="query">
                    <TabsTabLabel>Params</TabsTabLabel>
                  </TabsTab>
                  <TabsTab value="headers">
                    <TabsTabLabel>Headers</TabsTabLabel>
                  </TabsTab>
                  <TabsTab value="body" disabled={!acceptsBody}>
                    <TabsTabLabel>Body</TabsTabLabel>
                  </TabsTab>
                  <TabsTab value="variables">
                    <TabsTabLabel>Variables</TabsTabLabel>
                  </TabsTab>
                  {webhook && (
                    <TabsTab value="signing">
                      <TabsTabLabel>Signing</TabsTabLabel>
                    </TabsTab>
                  )}
                </TabsList>
                <TabsPanel value="headers" className="pt-2">
                  <Textarea
                    aria-label="Request headers, one Name: Value pair per line"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    className="h-40 resize-none font-mono"
                    rows={4}
                    placeholder="Accept: application/json"
                    value={draft.headers}
                    disabled={running}
                    onChange={(event) => updateDraft({ headers: event.target.value })}
                  />
                </TabsPanel>
                <TabsPanel value="query" className="pt-2">
                  <Textarea
                    aria-label="Query parameters, one name=value pair per line"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    className="h-40 resize-none font-mono"
                    rows={4}
                    placeholder="limit=3"
                    value={draft.query}
                    disabled={running}
                    onChange={(event) => updateDraft({ query: event.target.value })}
                  />
                </TabsPanel>
                <TabsPanel value="body" className="pt-2">
                  <div className="relative">
                    <Textarea
                      aria-label="Request body"
                      spellCheck={false}
                      autoCorrect="off"
                      autoCapitalize="off"
                      className="h-40 resize-none pb-10 font-mono"
                      rows={4}
                      placeholder="Request body"
                      value={draft.body}
                      disabled={running || !acceptsBody}
                      onChange={(event) => updateDraft({ body: event.target.value })}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      className="absolute end-2 bottom-2 bg-background"
                      disabled={running || !acceptsBody || formatBody(draft.body) === draft.body}
                      onClick={() => updateDraft({ body: formatBody(draft.body) })}
                    >
                      <Braces aria-hidden="true" /> Format JSON
                    </Button>
                  </div>
                </TabsPanel>
                <TabsPanel value="variables" className="pt-2">
                  <Textarea
                    aria-label="URL variables, one NAME=value per line"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    className="h-40 resize-none font-mono"
                    placeholder="BASE_URL=https://fakestoreapi.com"
                    value={draft.variables}
                    disabled={running}
                    onChange={(event) => updateDraft({ variables: event.target.value })}
                  />
                </TabsPanel>
                {webhook && (
                  <TabsPanel value="signing" className="pt-2">
                    <Label className="grid min-h-40 content-start gap-2">
                      Signing secret (optional)
                      <Input
                        type="password"
                        autoComplete="off"
                        size="sm"
                        placeholder="HMAC SHA-256"
                        value={draft.secret}
                        disabled={running}
                        onChange={(event) => updateDraft({ secret: event.target.value })}
                      />
                    </Label>
                  </TabsPanel>
                )}
              </Tabs>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  disabled={running}
                  onClick={() => updateDraft(initialDrafts[mode])}
                >
                  Reset draft
                </Button>
                <p className="m-0 text-xs text-muted-foreground">
                  {transport === 'sandbox'
                    ? 'Simulated delivery'
                    : 'Browser delivery · CORS required'}
                </p>
              </div>
            </form>
          </ResizablePanel>
          <ResizableHandle aria-label="Resize request and response panes" withHandle />
          <ResizablePanel
            defaultSize={45}
            minSize={32}
            maxSize={52}
            className="@max-2xl:scroll-fade @max-2xl:overflow-y-auto @max-2xl:overscroll-contain"
          >
            <section
              aria-label="Response"
              className="grid min-w-0 content-start gap-2 pt-3 @2xl:ps-4 @2xl:pt-0"
            >
              <h3 className="m-0 flex items-center gap-2 text-sm font-semibold">
                <Radio aria-hidden="true" className="size-4 text-muted-foreground" /> Response
              </h3>
              {result ? (
                <ResponseInspector
                  key={result.id}
                  response={result.response}
                  transport={result.transport}
                />
              ) : (
                <div className="grid min-h-70 content-center rounded-lg bg-muted p-4">
                  {running ? (
                    <div className="mx-auto grid w-full max-w-64 gap-2">
                      <Progress size="sm" value={null}>
                        <ProgressLabel>Waiting for a response…</ProgressLabel>
                        <ProgressTrack />
                      </Progress>
                      <p className="m-0 text-xs text-muted-foreground">
                        {transport === 'live'
                          ? 'Contacting the endpoint'
                          : 'Running in the sandbox'}
                      </p>
                    </div>
                  ) : error ? (
                    <div role="alert" className="mx-auto flex w-full max-w-64 items-start gap-2">
                      <CircleAlert
                        aria-hidden="true"
                        className="mt-0.5 size-4 shrink-0 text-destructive"
                      />
                      <p className="m-0 text-sm text-foreground">{error}</p>
                    </div>
                  ) : (
                    <EmptyState className="p-0 md:p-0 [&_[data-slot=empty-state-media][data-variant=illustration]]:w-20">
                      <EmptyStateHeader>
                        <EmptyStateMedia className="mb-1">
                          <DvCheckSeal />
                        </EmptyStateMedia>
                        <h4 className="m-0 text-sm font-medium">Ready to send</h4>
                        <EmptyStateDescription className="text-xs">
                          Send a request to see its status, headers, and body here.
                        </EmptyStateDescription>
                      </EmptyStateHeader>
                    </EmptyState>
                  )}
                </div>
              )}
            </section>
          </ResizablePanel>
        </Resizable>
      </div>
    </article>
  );
}

export { ApiWebhookRequestStudio };
