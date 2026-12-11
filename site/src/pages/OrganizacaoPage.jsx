import React, { useState } from 'react';
import { FolderTree, FileCode2, Play, Lock, Package, Layers } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const FILES = [
  {
    id: 'go.mod',
    path: 'conteudos/06-organizacao/go.mod',
    badge: 'Módulo',
    role: 'Define o nome do módulo Go ("Consumer") e a versão da linguagem (1.21.1), permitindo imports internos como "Consumer/pkg/web".',
    code: GO_SOURCES.orgGoMod,
  },
  {
    id: 'main.go',
    path: 'conteudos/06-organizacao/main.go',
    badge: 'Entrypoint',
    role: 'Ponto de entrada (package main). Importa apenas "Consumer/pkg/web" e itera sobre os usuários retornados.',
    code: GO_SOURCES.orgMain,
  },
  {
    id: 'pkg/web/users.go',
    path: 'conteudos/06-organizacao/pkg/web/users.go',
    badge: 'pkg/',
    role: 'Pacote público/reutilizável. Faz o HTTP GET e converte o JSON para domain.Users com json.Unmarshal.',
    code: GO_SOURCES.orgWeb,
  },
  {
    id: 'internal/domain/users.go',
    path: 'conteudos/06-organizacao/internal/domain/users.go',
    badge: 'internal/',
    role: 'Regra especial do compilador Go: pacotes dentro de internal/ só podem ser importados pelo próprio módulo Consumer.',
    code: GO_SOURCES.orgDomain,
  },
];

const FLOW_STEPS = [
  {
    file: 'main.go',
    label: '1. main() imprime "Request" e chama web.GetUsers()',
    log: 'Request',
  },
  {
    file: 'pkg/web/users.go',
    label: '2. pkg/web executa http.Get(...) na MockAPI',
    log: '[pkg/web] HTTP GET 200 OK -> io.ReadAll(resp.Body)',
  },
  {
    file: 'internal/domain/users.go',
    label: '3. json.Unmarshal preenche struct domain.Users',
    log: '[internal/domain] Users unmarshaled (3 registros)',
  },
  {
    file: 'main.go',
    label: '4. main() recebe slice e imprime cada usuário',
    log: '[0] User: Rafael\n[1] User: Maria\n[2] User: Carlos',
  },
];

export default function OrganizacaoPage({ completed, onToggleComplete }) {
  const [selectedFileId, setSelectedFileId] = useState('main.go');
  const [flowIdx, setFlowIdx] = useState(-1);
  const [running, setRunning] = useState(false);

  const selectedFile = FILES.find((f) => f.id === selectedFileId) || FILES[1];

  const simulateRun = () => {
    if (running) return;
    setRunning(true);
    setFlowIdx(0);
    setSelectedFileId(FLOW_STEPS[0].file);

    FLOW_STEPS.forEach((step, idx) => {
      if (idx === 0) return;
      setTimeout(() => {
        setFlowIdx(idx);
        setSelectedFileId(step.file);
        if (idx === FLOW_STEPS.length - 1) {
          setRunning(false);
        }
      }, idx * 850);
    });
  };

  const terminalLines =
    flowIdx < 0
      ? []
      : FLOW_STEPS.slice(0, flowIdx + 1).map((s, i) => ({
          type: i === FLOW_STEPS.length - 1 ? 'ok' : undefined,
          text: s.log,
        }));

  return (
    <div>
      <ModuleHeader
        moduleId="06-organizacao"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="grid-3" style={{ marginBottom: 20 }}>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Package size={16} color="#00add8" />
            <strong>go.mod (Consumer)</strong>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Raiz do módulo. Todos os imports locais começam com <code>Consumer/</code>.
          </p>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Lock size={16} color="#ec4899" />
            <strong>internal/domain</strong>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Protegido pelo compilador Go: módulos externos não conseguem importar código de{' '}
            <code>internal/</code>.
          </p>
        </div>
        <div className="card" style={{ padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Layers size={16} color="#10b981" />
            <strong>pkg/web</strong>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Camada de infraestrutura HTTP/JSON separada do <code>main.go</code> para facilitar testes e manutenção.
          </p>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <FolderTree size={18} color="#ec4899" />
              Explorador de Arquivos &amp; Fluxo
            </h2>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={running}
              onClick={simulateRun}
            >
              <Play size={14} />
              {running ? 'Executando...' : 'Simular go run .'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
            {FILES.map((f) => {
              const active = f.id === selectedFileId;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSelectedFileId(f.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 10,
                    border: `1px solid ${active ? '#00add8' : 'var(--border)'}`,
                    background: active ? 'var(--go-cyan-glow)' : 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                    <FileCode2 size={15} color={active ? '#38bdf8' : '#64748b'} />
                    {f.id}
                  </span>
                  <span className="pill" style={{ fontSize: 11 }}>{f.badge}</span>
                </button>
              );
            })}
          </div>

          <div className="mem-box" style={{ marginBottom: 16 }}>
            <div className="mem-addr">Papel arquitetural</div>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', fontFamily: 'var(--font-sans)', lineHeight: 1.55 }}>
              {selectedFile.role}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 16 }}>
            {FLOW_STEPS.map((step, i) => (
              <div
                key={step.label}
                style={{
                  fontSize: 12.5,
                  padding: '7px 10px',
                  borderRadius: 8,
                  border: `1px solid ${flowIdx === i ? '#10b981' : 'var(--border)'}`,
                  background: flowIdx === i ? 'rgba(16, 185, 129, 0.12)' : 'transparent',
                  color: flowIdx >= i ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                {step.label}
              </div>
            ))}
          </div>

          <TerminalBox
            command="cd conteudos/06-organizacao && go run ."
            lines={terminalLines}
            emptyText="Clique em 'Simular go run .' para acompanhar a execução entre os pacotes."
          />
        </div>

        <CodeViewer title={selectedFile.path} code={selectedFile.code} />
      </div>

      <ModuleFooterNav moduleId="06-organizacao" />
    </div>
  );
}
