import React, { useState } from 'react';
import { Globe, Play, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const PRESET_URLS = [
  {
    label: 'MockAPI (do api.go)',
    url: 'https://651ded2844e393af2d5a6c82.mockapi.io/api/v1/users',
  },
  {
    label: 'JSONPlaceholder /users',
    url: 'https://jsonplaceholder.typicode.com/users?_limit=3',
  },
  {
    label: 'Simular Erro de Rede',
    url: 'https://endpoint-invalido.exemplo.local/api/users',
  },
];

const FALLBACK_MOCK = [
  {
    id: '1',
    name: 'Rafael Mendes',
    createdAt: '2026-01-15T10:30:00.000Z',
    Age: '25',
  },
  {
    id: '2',
    name: 'Clara Oliveira',
    createdAt: '2026-02-02T14:12:00.000Z',
    Age: '36',
  },
];

export default function ApiPage({ completed, onToggleComplete }) {
  const [url, setUrl] = useState(PRESET_URLS[0].url);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const [elapsedMs, setElapsedMs] = useState(null);
  const [stage, setStage] = useState(0);
  const [logs, setLogs] = useState([]);

  const runGet = async () => {
    setLoading(true);
    setStatus(null);
    setStage(1);
    setLogs([{ prompt: true, text: `http.Get("${url}")` }]);
    const started = performance.now();

    try {
      const res = await fetch(url);
      const ms = Math.round(performance.now() - started);
      setElapsedMs(ms);
      setStatus(res.status);
      setStage(2);

      const text = await res.text();
      setStage(3);

      let formatted = text;
      try {
        formatted = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        // keep raw text
      }

      setLogs([
        { prompt: true, text: `http.Get("${url}")` },
        {
          type: res.ok ? 'ok' : 'warn',
          text: `HTTP ${res.status} (${ms} ms) — defer resp.Body.Close() agendado`,
        },
        { type: 'ok', text: `io.ReadAll(resp.Body) -> ${text.length} bytes lidos` },
        '--- string(body) ---',
        formatted.slice(0, 1800) + (formatted.length > 1800 ? '\n... (truncado)' : ''),
      ]);
    } catch (err) {
      const ms = Math.round(performance.now() - started);
      setElapsedMs(ms);
      setStatus('ERR');
      if (url.includes('endpoint-invalido')) {
        setLogs([
          { prompt: true, text: `http.Get("${url}")` },
          { type: 'err', text: `Aconteceu um erro: Get "${url}": dial tcp: no such host` },
        ]);
      } else {
        // Offline/CORS fallback so the interactive demo still works gracefully
        const mockText = JSON.stringify(FALLBACK_MOCK, null, 2);
        setStatus('MOCK 200');
        setStage(3);
        setLogs([
          { prompt: true, text: `http.Get("${url}")` },
          {
            type: 'warn',
            text: `Rede/CORS indisponível no navegador (${err.message}). Exibindo resposta simulada:`,
          },
          { type: 'ok', text: `io.ReadAll(resp.Body) -> ${mockText.length} bytes` },
          mockText,
        ]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ModuleHeader
        moduleId="04-get-e-api"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Globe size={18} color="#2e900d" />
              Cliente HTTP GET Interativo
            </h2>
            {status && (
              <span
                className={`pill ${
                  String(status).includes('200') ? 'pill-green' : 'pill-rose'
                }`}
              >
                {String(status).includes('200') ? (
                  <CheckCircle2 size={12} />
                ) : (
                  <AlertTriangle size={12} />
                )}
                Status: {status}
                {elapsedMs !== null && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, marginLeft: 4 }}>
                    <Clock size={11} /> {elapsedMs}ms
                  </span>
                )}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
            {PRESET_URLS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="btn btn-sm"
                onClick={() => setUrl(preset.url)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <input
              className="input"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
            />
            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={runGet}
            >
              <Play size={15} />
              {loading ? 'Buscando...' : 'GET'}
            </button>
          </div>

          {/* Pipeline visualizer */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 8,
              marginBottom: 16,
            }}
          >
            {[
              { step: 1, title: '1. http.Get(url)', sub: 'Envia requisição' },
              { step: 2, title: '2. defer Close()', sub: 'Fecha conexão' },
              { step: 3, title: '3. io.ReadAll()', sub: 'Lê []byte -> string' },
            ].map((s) => (
              <div
                key={s.step}
                className={`mem-box ${stage >= s.step ? 'mutated' : ''}`}
                style={{ padding: 10 }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: stage >= s.step ? '#2e900d' : 'var(--text-secondary)' }}>
                  {s.title}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{s.sub}</div>
              </div>
            ))}
          </div>

          <TerminalBox
            command="go run ./conteudos/04-get-e-api"
            lines={logs}
            emptyText="Escolha uma URL e clique em GET para executar a requisição HTTP."
          />
        </div>

        <CodeViewer
          title="conteudos/04-get-e-api/api.go"
          code={GO_SOURCES.api}
          highlightLines={stage === 1 ? [10] : stage === 2 ? [14] : stage === 3 ? [15, 17] : []}
        />
      </div>

      <ModuleFooterNav moduleId="04-get-e-api" />
    </div>
  );
}
