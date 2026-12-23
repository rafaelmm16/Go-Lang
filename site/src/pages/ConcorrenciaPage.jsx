import React, { useState, useRef, useEffect } from 'react';
import { Play, RotateCcw, Zap, Radio, Clock } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const INITIAL_WORKERS = [
  { id: 1, ms: 300 },
  { id: 2, ms: 150 },
  { id: 3, ms: 220 },
];

export default function ConcorrenciaPage({ completed, onToggleComplete }) {
  const [activeTab, setActiveTab] = useState('goroutines');

  // 1. Goroutines + WaitGroup lab
  const [workers, setWorkers] = useState(INITIAL_WORKERS);
  const [progress, setProgress] = useState({ 1: 0, 2: 0, 3: 0 });
  const [wgRunning, setWgRunning] = useState(false);
  const [wgLogs, setWgLogs] = useState([]);
  const [wgMode, setWgMode] = useState('concurrent'); // 'concurrent' | 'sequential'
  const timersRef = useRef([]);

  // 2. Channels + select lab
  const [apiMs, setApiMs] = useState(250);
  const [cacheMs, setCacheMs] = useState(100);
  const [timeoutMs, setTimeoutMs] = useState(500);
  const [chanRunning, setChanRunning] = useState(false);
  const [chanWinner, setChanWinner] = useState(null);
  const [chanLogs, setChanLogs] = useState([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearAllTimers, []);

  const runWaitGroup = () => {
    clearAllTimers();
    setWgRunning(true);
    setProgress({ 1: 0, 2: 0, 3: 0 });

    const scale = 3.2; // Visual slowdown so user sees concurrent execution clearly
    const logs = [
      {
        prompt: true,
        text:
          wgMode === 'concurrent'
            ? 'go run ./conteudos/07-concorrencia/goroutines (concorrente com go)'
            : 'Executando sem goroutines (sequencial para comparação)',
      },
    ];
    setWgLogs(logs);

    if (wgMode === 'concurrent') {
      const maxMs = Math.max(...workers.map((w) => w.ms));
      workers.forEach((w) => {
        setWgLogs((prev) => [
          ...prev,
          `[Worker ${w.id}] iniciando tarefa (${w.ms}ms)...`,
        ]);
        const steps = 10;
        for (let s = 1; s <= steps; s++) {
          const tid = setTimeout(() => {
            setProgress((prev) => ({ ...prev, [w.id]: s * 10 }));
          }, ((w.ms * scale) / steps) * s);
          timersRef.current.push(tid);
        }
        const doneTid = setTimeout(() => {
          setWgLogs((prev) => [
            ...prev,
            { type: 'ok', text: `[Worker ${w.id}] concluído! (defer wg.Done())` },
          ]);
        }, w.ms * scale);
        timersRef.current.push(doneTid);
      });

      const endTid = setTimeout(() => {
        setWgLogs((prev) => [
          ...prev,
          {
            type: 'ok',
            text: `wg.Wait() liberado! Tempo total: ~${maxMs}ms (em vez de ${workers.reduce(
              (a, b) => a + b.ms,
              0
            )}ms sequencial)`,
          },
        ]);
        setWgRunning(false);
      }, maxMs * scale + 60);
      timersRef.current.push(endTid);
    } else {
      let accDelay = 0;
      workers.forEach((w) => {
        const startDelay = accDelay;
        const startTid = setTimeout(() => {
          setWgLogs((prev) => [
            ...prev,
            `[Worker ${w.id}] iniciando tarefa (${w.ms}ms)...`,
          ]);
        }, startDelay);
        timersRef.current.push(startTid);

        const steps = 10;
        for (let s = 1; s <= steps; s++) {
          const tid = setTimeout(() => {
            setProgress((prev) => ({ ...prev, [w.id]: s * 10 }));
          }, startDelay + ((w.ms * scale) / steps) * s);
          timersRef.current.push(tid);
        }

        accDelay += w.ms * scale;
        const doneTid = setTimeout(() => {
          setWgLogs((prev) => [...prev, `[Worker ${w.id}] concluído!`]);
        }, accDelay);
        timersRef.current.push(doneTid);
      });

      const totalReal = workers.reduce((a, b) => a + b.ms, 0);
      const endTid = setTimeout(() => {
        setWgLogs((prev) => [
          ...prev,
          { type: 'warn', text: `Modo sequencial finalizado em ${totalReal}ms (soma de todos)` },
        ]);
        setWgRunning(false);
      }, accDelay + 60);
      timersRef.current.push(endTid);
    }
  };

  const runChannels = () => {
    clearAllTimers();
    setChanRunning(true);
    setChanWinner(null);
    setChanLogs([
      { prompt: true, text: 'go run ./conteudos/07-concorrencia/channels' },
      `Lançando produtor("API", ${apiMs}ms) e produtor("Cache", ${cacheMs}ms)...`,
      `select aguardando primeiro canal ou timeout de ${timeoutMs}ms...`,
    ]);

    const minTime = Math.min(apiMs, cacheMs, timeoutMs);
    const tid = setTimeout(() => {
      if (timeoutMs <= apiMs && timeoutMs <= cacheMs) {
        setChanWinner('timeout');
        setChanLogs((prev) => [
          ...prev,
          { type: 'err', text: `Timeout (${timeoutMs}ms): nenhuma resposta a tempo` },
        ]);
      } else if (cacheMs <= apiMs) {
        setChanWinner('cache');
        setChanLogs((prev) => [
          ...prev,
          { type: 'ok', text: `Primeiro a responder: Mensagem de Cache (${cacheMs}ms)` },
        ]);
      } else {
        setChanWinner('api');
        setChanLogs((prev) => [
          ...prev,
          { type: 'ok', text: `Primeiro a responder: Mensagem de API (${apiMs}ms)` },
        ]);
      }
      setChanRunning(false);
    }, Math.min(900, Math.max(250, minTime * 1.4)));
    timersRef.current.push(tid);
  };

  const totalSeq = workers.reduce((a, b) => a + b.ms, 0);
  const totalConc = Math.max(...workers.map((w) => w.ms));

  return (
    <div>
      <ModuleHeader
        moduleId="07-concorrencia"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'goroutines' ? 'active' : ''}`}
          onClick={() => setActiveTab('goroutines')}
        >
          goroutines/main.go
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'channels' ? 'active' : ''}`}
          onClick={() => setActiveTab('channels')}
        >
          channels/main.go
        </button>
      </div>

      {activeTab === 'goroutines' ? (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Zap size={18} color="#2e900d" />
                Simulador: Goroutines &amp; sync.WaitGroup
              </h2>
              <span className="pill pill-green">
                Ganho: {totalSeq}ms → {totalConc}ms
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${wgMode === 'concurrent' ? 'btn-primary' : ''}`}
                onClick={() => setWgMode('concurrent')}
              >
                Concorrente (go worker)
              </button>
              <button
                type="button"
                className={`btn btn-sm ${wgMode === 'sequential' ? 'btn-primary' : ''}`}
                onClick={() => setWgMode('sequential')}
              >
                Sequencial (sem go)
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {workers.map((w) => (
                <div key={w.id} className="mem-box" style={{ padding: 12 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                      fontSize: 12.5,
                    }}
                  >
                    <strong>Worker #{w.id}</strong>
                    <span style={{ color: 'var(--text-secondary)' }}>
                      {w.ms}ms · {progress[w.id] || 0}%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      background: '#e3e6de',
                      overflow: 'hidden',
                      marginBottom: 8,
                    }}
                  >
                    <div
                      style={{
                        width: `${progress[w.id] || 0}%`,
                        height: '100%',
                        borderRadius: 999,
                        background:
                          progress[w.id] === 100
                            ? '#2e900d'
                            : 'linear-gradient(90deg, #57a717, #96d463)',
                        transition: 'width 0.12s linear',
                      }}
                    />
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={500}
                    step={20}
                    value={w.ms}
                    disabled={wgRunning}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setWorkers((prev) =>
                        prev.map((item) => (item.id === w.id ? { ...item, ms: val } : item))
                      );
                    }}
                    style={{ width: '100%' }}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={wgRunning}
                onClick={runWaitGroup}
              >
                <Play size={15} />
                {wgRunning ? 'Executando...' : 'Executar Workers'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  clearAllTimers();
                  setWgRunning(false);
                  setProgress({ 1: 0, 2: 0, 3: 0 });
                  setWgLogs([]);
                  setWorkers(INITIAL_WORKERS);
                }}
              >
                <RotateCcw size={15} />
                Resetar
              </button>
            </div>

            <TerminalBox
              command="go run ./conteudos/07-concorrencia/goroutines"
              lines={wgLogs}
              emptyText="Clique em 'Executar Workers' para comparar goroutines concorrentes vs execução sequencial."
            />
          </div>

          <CodeViewer
            title="conteudos/07-concorrencia/goroutines/main.go"
            code={GO_SOURCES.goroutines}
            highlightLines={wgRunning ? [10, 25, 26, 29] : [9, 10, 25, 26, 29]}
          />
        </div>
      ) : (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Radio size={18} color="#2e900d" />
                Corrida de Channels com select
              </h2>
              {chanWinner && (
                <span className={`pill ${chanWinner === 'timeout' ? 'pill-rose' : 'pill-green'}`}>
                  Vencedor: {chanWinner.toUpperCase()}
                </span>
              )}
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 16 }}>
              Ajuste o tempo de resposta de cada goroutine e o timeout do <code>time.After</code> para
              ver qual ramo do <code>select</code> vence primeiro.
            </p>

            <div className="grid-3" style={{ gap: 10, marginBottom: 16 }}>
              <div className={`mem-box ${chanWinner === 'cache' ? 'mutated' : ''}`}>
                <div className="mem-addr">chCache</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{cacheMs}ms</div>
                <input
                  type="range"
                  min={50}
                  max={600}
                  step={25}
                  value={cacheMs}
                  onChange={(e) => setCacheMs(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>

              <div className={`mem-box ${chanWinner === 'api' ? 'mutated' : ''}`}>
                <div className="mem-addr">chAPI</div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{apiMs}ms</div>
                <input
                  type="range"
                  min={50}
                  max={600}
                  step={25}
                  value={apiMs}
                  onChange={(e) => setApiMs(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>

              <div
                className="mem-box"
                style={
                  chanWinner === 'timeout'
                    ? { borderColor: '#d9384a', background: '#fdecef' }
                    : undefined
                }
              >
                <div className="mem-addr" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={11} /> time.After
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{timeoutMs}ms</div>
                <input
                  type="range"
                  min={50}
                  max={600}
                  step={25}
                  value={timeoutMs}
                  onChange={(e) => setTimeoutMs(Number(e.target.value))}
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={chanRunning}
                onClick={runChannels}
              >
                <Play size={15} />
                {chanRunning ? 'Aguardando select...' : 'Executar select'}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setCacheMs(450);
                  setApiMs(400);
                  setTimeoutMs(150);
                }}
              >
                Forçar Timeout
              </button>
            </div>

            <TerminalBox
              command="go run ./conteudos/07-concorrencia/channels"
              lines={chanLogs}
              emptyText="Clique em 'Executar select' para ver qual canal entrega a mensagem primeiro."
            />
          </div>

          <CodeViewer
            title="conteudos/07-concorrencia/channels/main.go"
            code={GO_SOURCES.channels}
            highlightLines={
              chanWinner === 'cache'
                ? [20, 21, 22]
                : chanWinner === 'api'
                ? [20, 23, 24]
                : chanWinner === 'timeout'
                ? [20, 25, 26]
                : [14, 15, 20]
            }
          />
        </div>
      )}

      <ModuleFooterNav moduleId="07-concorrencia" />
    </div>
  );
}
