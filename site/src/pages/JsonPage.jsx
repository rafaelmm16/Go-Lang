import React, { useState } from 'react';
import { FileJson, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const DEFAULT_JSON = `[
  {
    "createdAt": "2026-03-10T12:00:00Z",
    "name": "Rafael",
    "avatar": "https://api.dicebear.com/9.x/bottts/svg?seed=Rafael",
    "Age": "25",
    "id": "1"
  },
  {
    "createdAt": "2026-03-11T15:30:00Z",
    "name": "Maria",
    "avatar": "https://api.dicebear.com/9.x/bottts/svg?seed=Maria",
    "Age": "22",
    "id": "2"
  },
  {
    "createdAt": "2026-03-12T09:15:00Z",
    "name": "Carlos",
    "avatar": "https://api.dicebear.com/9.x/bottts/svg?seed=Carlos",
    "Age": "31",
    "id": "3"
  }
]`;

export default function JsonPage({ completed, onToggleComplete }) {
  const [rawJson, setRawJson] = useState(DEFAULT_JSON);

  let parsed = null;
  let parseError = null;
  try {
    const result = JSON.parse(rawJson);
    if (!Array.isArray(result)) {
      parseError = 'json: cannot unmarshal object into Go value of type main.Users (esperado array [])';
    } else {
      parsed = result;
    }
  } catch (e) {
    parseError = e.message;
  }

  const terminalLines = parseError
    ? [
        'Request',
        { type: 'err', text: 'Deu erro ao converter' },
        { type: 'warn', text: `Detalhes: ${parseError}` },
      ]
    : [
        'Request',
        { type: 'ok', text: `json.Unmarshal(body, &users) -> ${parsed.length} structs convertidas` },
        ...parsed.slice(0, 3).map((u, idx) => `users[${idx}].Name => ${u.name ?? '""'}`),
      ];

  return (
    <div>
      <ModuleHeader
        moduleId="05-json"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <FileJson size={18} color="#f59e0b" />
              Payload JSON (Editável)
            </h2>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => setRawJson('[{"name": "Rafael", "Age": 25,, }]')}
              >
                Simular Erro
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setRawJson(DEFAULT_JSON)}
              >
                <RotateCcw size={12} /> Restaurar
              </button>
            </div>
          </div>

          <textarea
            className="textarea"
            rows={13}
            value={rawJson}
            onChange={(e) => setRawJson(e.target.value)}
            spellCheck={false}
          />

          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            {parseError ? (
              <span className="pill pill-rose">
                <AlertCircle size={13} /> JSON inválido — Unmarshal retorna erro
              </span>
            ) : (
              <span className="pill pill-green">
                <CheckCircle2 size={13} /> Unmarshal OK ({parsed.length} itens em Users)
              </span>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Structs Go Desserializadas (Users)</h2>
            <span className="pill pill-amber">Struct Tags</span>
          </div>

          <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 14 }}>
            Note como a tag <code style={{ color: '#fbbf24' }}>`json:&quot;Age&quot;`</code> (com A
            maiúsculo) e <code style={{ color: '#38bdf8' }}>`json:&quot;name&quot;`</code> mapeiam
            exatamente as chaves do JSON para os campos exportados da struct Go.
          </p>

          {parsed ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {parsed.map((u, idx) => (
                <div key={idx} className="mem-box" style={{ padding: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <strong style={{ color: '#38bdf8' }}>users[{idx}]</strong>
                    <span className="pill" style={{ fontSize: 11 }}>ID: {u.id ?? '""'}</span>
                  </div>
                  <div style={{ fontSize: 12.5, lineHeight: 1.6 }}>
                    <div>
                      <span style={{ color: '#64748b' }}>Name:</span> &quot;{u.name ?? ''}&quot;
                    </div>
                    <div>
                      <span style={{ color: '#64748b' }}>Age:</span> &quot;{u.Age ?? ''}&quot;
                    </div>
                    <div>
                      <span style={{ color: '#64748b' }}>CreatedAt:</span> {u.createdAt ?? '0001-01-01T00:00:00Z'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mem-box" style={{ borderColor: '#f43f5e', marginBottom: 16 }}>
              <span style={{ color: '#fb7185', fontSize: 12.5 }}>{parseError}</span>
            </div>
          )}

          <TerminalBox command="go run ./conteudos/05-json" lines={terminalLines} />
        </div>
      </div>

      <CodeViewer
        title="conteudos/05-json/json.go"
        code={GO_SOURCES.json}
        highlightLines={parseError ? [32, 33, 34, 35] : [11, 12, 13, 14, 15, 16, 17, 32]}
      />

      <ModuleFooterNav moduleId="05-json" />
    </div>
  );
}
