import React, { useState } from 'react';
import { CheckCircle2, XCircle, Send, ShieldCheck } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

export default function OopPage({ completed, onToggleComplete }) {
  const [activeTab, setActiveTab] = useState('interfaces');

  // Metodo Lab
  const [site, setSite] = useState({
    Criador: 'Rafael',
    URL: 'https://github.com/rafaelmm16/Go-lang',
  });
  const [inputCriador, setInputCriador] = useState('Rafael2');
  const [inputUrl, setInputUrl] = useState('https://github.com/rafaelmm16/Go-Lang');
  const [pointerReceiver, setPointerReceiver] = useState(true);
  const [metodoLogs, setMetodoLogs] = useState([
    'Dado salvo',
    'Dado salvo',
    'Site: https://github.com/rafaelmm16/Go-lang',
    'Criador: Rafael',
  ]);

  // Interface Lab
  const [roboImplementsSente, setRoboImplementsSente] = useState(false);
  const [falaTexto, setFalaTexto] = useState('HI');
  const [sentimentoTexto, setSentimentoTexto] = useState('alegria');
  const [ifaceLogs, setIfaceLogs] = useState([
    'p := &Pessoa{}  |  r := &Robo{}',
    'p.Fala("HI") -> HI',
    'r.Fala("01") -> 01',
    { type: 'ok', text: 'CadastroCPF(p) -> CPF cadastrado' },
  ]);

  const applySiteChanges = () => {
    if (pointerReceiver) {
      setSite({ Criador: inputCriador, URL: inputUrl });
      setMetodoLogs((prev) => [
        ...prev,
        'Dado salvo',
        'Dado salvo',
        { type: 'ok', text: `Site: ${inputUrl}` },
        { type: 'ok', text: `Criador: ${inputCriador}` },
      ]);
    } else {
      setMetodoLogs((prev) => [
        ...prev,
        {
          type: 'warn',
          text: 'Receptor por valor (s Site): alterou apenas a cópia! Struct original inalterada.',
        },
        `Site: ${site.URL}`,
        `Criador: ${site.Criador}`,
      ]);
    }
  };

  const tryCadastroCPF = (target) => {
    if (target === 'Pessoa') {
      setIfaceLogs((prev) => [
        ...prev,
        { type: 'ok', text: 'CadastroCPF(p) -> CPF cadastrado (*Pessoa implementa Humano)' },
      ]);
      return;
    }

    if (roboImplementsSente) {
      setIfaceLogs((prev) => [
        ...prev,
        {
          type: 'ok',
          text: 'CadastroCPF(r) -> CPF cadastrado! (Agora *Robo implementa Fala e Sente)',
        },
      ]);
    } else {
      setIfaceLogs((prev) => [
        ...prev,
        {
          type: 'err',
          text: 'Erro de compilação: cannot use r (variable of type *Robo) as Humano value in argument to CadastroCPF: *Robo does not implement Humano (missing method Sente)',
        },
      ]);
    }
  };

  return (
    <div>
      <ModuleHeader
        moduleId="03-oop-go"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'interfaces' ? 'active' : ''}`}
          onClick={() => setActiveTab('interfaces')}
        >
          interfaces/interfaces.go
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'metodo' ? 'active' : ''}`}
          onClick={() => setActiveTab('metodo')}
        >
          metodo/metodo.go
        </button>
      </div>

      {activeTab === 'interfaces' ? (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Verificador da Interface Humano</h2>
              <span className="pill pill-cyan">Implementação Implícita</span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 16 }}>
              Em Go não existe a palavra-chave <code>implements</code>: qualquer tipo que possua os
              métodos <code>Fala(string)</code> e <code>Sente(string)</code> satisfaz{' '}
              <code>Humano</code> automaticamente.
            </p>

            <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
              <div className="mem-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <strong>*Pessoa</strong>
                  <span className="pill pill-green">
                    <CheckCircle2 size={12} /> Humano
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#2e900d' }}>✓ Fala(texto string)</div>
                <div style={{ fontSize: 12, color: '#2e900d', marginBottom: 10 }}>
                  ✓ Sente(sentimento string)
                </div>
                <button
                  type="button"
                  className="btn btn-sm btn-success"
                  style={{ width: '100%' }}
                  onClick={() => tryCadastroCPF('Pessoa')}
                >
                  <ShieldCheck size={14} />
                  CadastroCPF(p)
                </button>
              </div>

              <div className="mem-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <strong>*Robo</strong>
                  <span className={`pill ${roboImplementsSente ? 'pill-green' : 'pill-rose'}`}>
                    {roboImplementsSente ? (
                      <>
                        <CheckCircle2 size={12} /> Humano
                      </>
                    ) : (
                      <>
                        <XCircle size={12} /> Não é Humano
                      </>
                    )}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: '#2e900d' }}>✓ Fala(texto string)</div>
                <div
                  style={{
                    fontSize: 12,
                    color: roboImplementsSente ? '#2e900d' : '#c22538',
                    marginBottom: 10,
                  }}
                >
                  {roboImplementsSente ? '✓ Sente(sentimento string)' : '✗ falta Sente(string)'}
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${roboImplementsSente ? 'btn-success' : 'btn-danger'}`}
                  style={{ width: '100%' }}
                  onClick={() => tryCadastroCPF('Robo')}
                >
                  <ShieldCheck size={14} />
                  CadastroCPF(r)
                </button>
              </div>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: 13,
                  cursor: 'pointer',
                  color: 'var(--go-cyan-light)',
                }}
              >
                <input
                  type="checkbox"
                  checked={roboImplementsSente}
                  onChange={(e) => setRoboImplementsSente(e.target.checked)}
                />
                Adicionar método <code>func (r *Robo) Sente(s string)</code> ao Robô
              </label>
            </div>

            <div className="grid-2" style={{ gap: 8, marginBottom: 14 }}>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  className="input"
                  value={falaTexto}
                  onChange={(e) => setFalaTexto(e.target.value)}
                  placeholder="Texto..."
                />
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    setIfaceLogs((prev) => [...prev, `p.Fala("${falaTexto}") -> ${falaTexto}`])
                  }
                >
                  <Send size={13} /> Fala
                </button>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <input
                  className="input"
                  value={sentimentoTexto}
                  onChange={(e) => setSentimentoTexto(e.target.value)}
                  placeholder="Sentimento..."
                />
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() =>
                    setIfaceLogs((prev) => [
                      ...prev,
                      `p.Sente("${sentimentoTexto}") -> estou sentindo ${sentimentoTexto}`,
                    ])
                  }
                >
                  <Send size={13} /> Sente
                </button>
              </div>
            </div>

            <TerminalBox command="go run ./conteudos/03-oop-go/interfaces" lines={ifaceLogs} />
          </div>

          <CodeViewer
            title="conteudos/03-oop-go/interfaces/interfaces.go"
            code={GO_SOURCES.interfaces}
            highlightLines={[5, 6, 7, 8, 30, 31, 32, 41, 42]}
          />
        </div>
      ) : (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Métodos com Receptor (*Site)</h2>
              <span className={`pill ${pointerReceiver ? 'pill-green' : 'pill-amber'}`}>
                {pointerReceiver ? 'func (s *Site)' : 'func (s Site)'}
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
              <button
                type="button"
                className={`btn btn-sm ${pointerReceiver ? 'btn-primary' : ''}`}
                onClick={() => setPointerReceiver(true)}
              >
                Ponteiro Receptor (*Site)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${!pointerReceiver ? 'btn-primary' : ''}`}
                onClick={() => setPointerReceiver(false)}
              >
                Valor Receptor (Site)
              </button>
            </div>

            <div className="mem-box" style={{ marginBottom: 14 }}>
              <div className="mem-addr">Estado atual da struct Site</div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>Criador:</span>{' '}
                <strong style={{ color: 'var(--ink)' }}>&quot;{site.Criador}&quot;</strong>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>URL:</span>{' '}
                <strong style={{ color: '#2e900d' }}>&quot;{site.URL}&quot;</strong>
              </div>
            </div>

            <div className="grid-2" style={{ gap: 10, marginBottom: 14 }}>
              <div>
                <label className="field-label">DefineCriador(name)</label>
                <input
                  className="input"
                  value={inputCriador}
                  onChange={(e) => setInputCriador(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">DefineUrl(URL)</label>
                <input
                  className="input"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ marginBottom: 16 }}
              onClick={applySiteChanges}
            >
              Chamar Métodos na Struct
            </button>

            <TerminalBox command="go run ./conteudos/03-oop-go/metodo" lines={metodoLogs} />
          </div>

          <CodeViewer
            title="conteudos/03-oop-go/metodo/metodo.go"
            code={GO_SOURCES.metodo}
            highlightLines={[12, 13, 17, 18]}
          />
        </div>
      )}

      <ModuleFooterNav moduleId="03-oop-go" />
    </div>
  );
}
