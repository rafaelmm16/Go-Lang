import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, Play, Pause, RotateCcw, Lock, Unlock, Zap } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

export default function ProjetosPage({ completed, onToggleComplete }) {
  const [points, setPoints] = useState(0);
  const [manualClicks, setManualClicks] = useState(0);
  const [autoTicks, setAutoTicks] = useState(0);
  const [goroutineRunning, setGoroutineRunning] = useState(true);
  const [mutexLockedBy, setMutexLockedBy] = useState(null);
  const [events, setEvents] = useState([
    'app := tview.NewApplication() iniciado',
    'goroutine iniciada: +10 pontos a cada 1s',
  ]);
  const lockTimerRef = useRef(null);

  const flashMutex = (actor, msg) => {
    setMutexLockedBy(actor);
    setEvents((prev) => [msg, ...prev].slice(0, 10));
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => setMutexLockedBy(null), 260);
  };

  useEffect(() => {
    if (!goroutineRunning) return undefined;
    const id = setInterval(() => {
      setPoints((p) => p + 10);
      setAutoTicks((t) => t + 1);
      flashMutex('goroutine', '[goroutine] Lock() -> *points += 10 -> Unlock() -> QueueUpdateDraw()');
    }, 1000);
    return () => clearInterval(id);
  }, [goroutineRunning]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  const handleManualClick = () => {
    setPoints((p) => p + 1);
    setManualClicks((c) => c + 1);
    flashMutex('button', '[tview.Button] Lock() -> points++ -> Unlock() -> updatePoints()');
  };

  const handleReset = () => {
    setPoints(0);
    setManualClicks(0);
    setAutoTicks(0);
    setEvents(['Contador resetado para Pontos: 0']);
  };

  return (
    <div>
      <ModuleHeader
        moduleId="projetos"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">
              <Gamepad2 size={18} color="#2e900d" />
              Simulador TUI (rivo/tview)
            </h2>
            <span className={`pill ${mutexLockedBy ? 'pill-amber' : 'pill-green'}`}>
              {mutexLockedBy ? <Lock size={12} /> : <Unlock size={12} />}
              {mutexLockedBy ? `Mutex LOCK (${mutexLockedBy})` : 'Mutex Unlocked'}
            </span>
          </div>

          {/* TUI Screen */}
          <div
            style={{
              background: '#151814',
              border: '1px solid rgba(21, 24, 20, 0.14)',
              borderRadius: 20,
              overflow: 'hidden',
              fontFamily: 'var(--font-mono)',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                background: '#1f241d',
                padding: '9px 14px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                fontSize: 12,
                color: '#a4aaa2',
                display: 'flex',
                justifyContent: 'space-between',
              }}
            >
              <span>$ cd conteudos/projetos/jogo-clicker &amp;&amp; go run .</span>
              <span style={{ color: goroutineRunning ? '#96d463' : '#f6c465' }}>
                {goroutineRunning ? '● goroutine ativa' : '⏸ pausada'}
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                minHeight: 165,
              }}
            >
              <div
                style={{
                  borderRight: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 11, color: '#888c87', marginBottom: 6 }}>
                  tview.TextView
                </div>
                <div style={{ fontSize: 28, fontWeight: 700, color: '#a7e352', fontVariantNumeric: 'tabular-nums' }}>
                  Pontos: {points}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 20,
                }}
              >
                <div style={{ fontSize: 11, color: '#888c87', marginBottom: 10 }}>
                  tview.Button
                </div>
                <button
                  type="button"
                  onClick={handleManualClick}
                  style={{
                    background: 'linear-gradient(135deg, #57a717, #96d463)',
                    color: '#151814',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: 12.5,
                    padding: '11px 16px',
                    border: 'none',
                    borderRadius: 9999,
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(150, 212, 99, 0.28)',
                  }}
                >
                  [ Clique para ganhar pontos ]
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
            <button
              type="button"
              className={`btn ${goroutineRunning ? '' : 'btn-primary'}`}
              onClick={() => setGoroutineRunning((v) => !v)}
            >
              {goroutineRunning ? <Pause size={15} /> : <Play size={15} />}
              {goroutineRunning ? 'Pausar Goroutine (+10/s)' : 'Retomar Goroutine (+10/s)'}
            </button>
            <button type="button" className="btn" onClick={handleReset}>
              <RotateCcw size={15} />
              Resetar
            </button>
          </div>

          <div className="grid-2" style={{ gap: 10, marginBottom: 16 }}>
            <div className="mem-box">
              <div className="mem-addr">Cliques manuais (+1)</div>
              <strong style={{ fontSize: 22, color: 'var(--ink)' }}>{manualClicks}</strong>
            </div>
            <div className="mem-box">
              <div className="mem-addr">Ticks da goroutine (+10/s)</div>
              <strong style={{ fontSize: 22, color: '#2e900d' }}>
                {autoTicks} ({autoTicks * 10} pts)
              </strong>
            </div>
          </div>

          <div className="mem-box">
            <div
              className="mem-addr"
              style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}
            >
              <Zap size={12} /> Log de sincronização (sync.Mutex)
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.65, color: 'var(--text-secondary)', maxHeight: 165, overflowY: 'auto' }}>
              {events.map((ev, i) => (
                <div key={i} style={{ opacity: Math.max(0.45, 1 - i * 0.08) }}>
                  {ev}
                </div>
              ))}
            </div>
          </div>
        </div>

        <CodeViewer
          title="conteudos/projetos/jogo-clicker/clicker.go"
          code={GO_SOURCES.clicker}
          highlightLines={
            mutexLockedBy === 'goroutine'
              ? [39, 40, 41, 42, 43, 56, 57, 58, 59]
              : mutexLockedBy === 'button'
              ? [31, 32, 33, 34, 35]
              : [12, 39, 56]
          }
        />
      </div>

      <ModuleFooterNav moduleId="projetos" />
    </div>
  );
}
