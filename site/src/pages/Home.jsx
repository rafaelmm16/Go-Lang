import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Check,
  CheckCircle2,
  Cpu,
  FileCode2,
  FileJson,
  FlaskConical,
  FolderTree,
  Gamepad2,
  Globe,
  RotateCcw,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';
import { MODULES } from '../data/modules';

const ICONS = {
  '01-introducao': BookOpen,
  '02-structs-e-ponteiros': Cpu,
  '03-oop-go': Boxes,
  '04-get-e-api': Globe,
  '05-json': FileJson,
  '06-organizacao': FolderTree,
  '07-concorrencia': Zap,
  '08-erros-e-testes': FlaskConical,
  projetos: Gamepad2,
};

const MODULE_TIPS = {
  '01-introducao':
    'Comece testando o loop for true com break e compare var, const e := no inspetor de variáveis em tempo real.',
  '02-structs-e-ponteiros':
    'Alterne entre ponteiro (*int) e cópia por valor no laboratório de memória para ver o endereço 0xc00001a080 mudar ao vivo.',
  '03-oop-go':
    'Ative o método Sente() no *Robo para ver na hora como Go satisfaz interfaces implicitamente sem a palavra implements.',
  '04-get-e-api':
    'Execute uma chamada HTTP GET real ou simule erro de rede para acompanhar o pipeline http.Get → defer Close → io.ReadAll.',
  '05-json':
    'Edite o payload JSON diretamente no editor e quebre a sintaxe de propósito para ver como json.Unmarshal trata erros.',
  '06-organizacao':
    'Clique em Simular go run . para observar o fluxo de chamadas entre main.go, pkg/web e o pacote protegido internal/domain.',
  '07-concorrencia':
    'Compare execução concorrente vs sequencial nos workers com WaitGroup e force um timeout no bloco select com time.After.',
  '08-erros-e-testes':
    'Teste o wrapping de erros com %w e errors.Is, depois ative o bug simulado no Table-Driven Test Runner para ver o go test -v falhar.',
  projetos:
    'Deixe a goroutine somando +10/s enquanto clica manualmente para observar o sync.Mutex sincronizando os acessos concorrentes.',
};

const TICK_HEIGHTS_A = [8, 13, 18, 11, 16, 10, 19, 14, 9, 17, 12, 18, 10, 15, 19, 12, 14, 9, 16, 11];
const TICK_HEIGHTS_B = [10, 14, 11, 16, 13, 18, 11, 15, 19, 12, 16, 20, 11, 14, 9, 13, 10, 14, 8, 11];

export default function Home({ completedIds, onToggleComplete, onResetProgress }) {
  const navigate = useNavigate();
  const [queueTab, setQueueTab] = useState('pending');
  const [panelTab, setPanelTab] = useState('summary');

  const pendingModules = MODULES.filter((m) => !completedIds.includes(m.id));
  const doneModules = MODULES.filter((m) => completedIds.includes(m.id));

  const [selectedId, setSelectedId] = useState(() =>
    pendingModules[0]?.id || MODULES[0].id
  );

  const selectedMod = MODULES.find((m) => m.id === selectedId) || MODULES[0];
  const SelectedIcon = ICONS[selectedMod.id] || BookOpen;
  const isSelectedDone = completedIds.includes(selectedMod.id);

  const total = MODULES.length;
  const doneCount = completedIds.length;
  const pct = Math.round((doneCount / total) * 100);
  const totalFiles = MODULES.reduce((acc, m) => acc + m.filesCount, 0);

  // Determine the 2 featured cards for the left column based on active queue tab
  const queueList =
    queueTab === 'pending'
      ? pendingModules
      : queueTab === 'done'
      ? doneModules
      : MODULES;

  const featuredTwo = queueList.slice(0, 2);

  // Middle column activity feed: show 4 distinct modules
  const activityFeed = MODULES.slice(0, 4);

  // Needle position on the 3rd confidence band (clamped 16%..82%)
  const needleLeft = Math.max(16, Math.min(82, pct === 0 ? 34 : pct));

  const handleCycleNext = () => {
    const idx = MODULES.findIndex((m) => m.id === selectedMod.id);
    const next = MODULES[(idx + 1) % MODULES.length];
    setSelectedId(next.id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 3-Column Asymmetric Bento Grid (Tendr Layout) */}
      <div className="bento-grid">
        {/* ================= COLUMN 1 (LEFT) ================= */}
        <div className="bento-col-left">
          {/* Greeting */}
          <div className="hero-greeting">
            <h1 className="hero-greeting-title">Olá, Gopher!</h1>
            <p className="hero-greeting-sub">Veja sua evolução em Go-Lang hoje</p>
          </div>

          {/* Hero KPI + 3-Segment Confidence Bands (directly on light canvas) */}
          <div className="hero-kpi-block">
            <div className="hero-kpi-row">
              <div className="hero-kpi-number">
                {pct}
                <span className="hero-kpi-percent">%</span>
              </div>
              <div className="hero-kpi-meta">
                <div>
                  <strong>+{doneCount} módulos</strong> de {total} no repositório
                </div>
                <div>Trilha prática · {totalFiles} arquivos .go mapeados</div>
                <div>Progresso sincronizado localmente</div>
              </div>
            </div>

            <div className="confidence-bands">
              <div className="band-item">
                <div className="band-label">
                  <span>Básico</span>
                  <strong>01–03</strong>
                </div>
                <div className="band-pill" />
              </div>

              <div className="band-item">
                <div className="band-label">
                  <span>Intermediário</span>
                  <strong>04–06</strong>
                </div>
                <div className="band-pill band-mid" />
              </div>

              <div className="band-item">
                <div className="band-label">
                  <span>Avançado</span>
                  <strong>07–09</strong>
                </div>
                <div className="band-pill band-high">
                  <span className="band-needle" style={{ left: `${needleLeft}%` }} />
                  <span className="band-hollow-dot" />
                </div>
              </div>
            </div>

            <div className="band-footer">
              Domínio da trilha <strong>{pct}%</strong>
            </div>
          </div>

          {/* Queue Tabs */}
          <div className="queue-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={queueTab === 'pending'}
              className={`queue-tab ${queueTab === 'pending' ? 'active' : ''}`}
              onClick={() => setQueueTab('pending')}
            >
              Para estudar
              <span className="queue-badge">{pendingModules.length}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={queueTab === 'all'}
              className={`queue-tab ${queueTab === 'all' ? 'active' : ''}`}
              onClick={() => setQueueTab('all')}
            >
              Todos ({total})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={queueTab === 'done'}
              className={`queue-tab ${queueTab === 'done' ? 'active' : ''}`}
              onClick={() => setQueueTab('done')}
            >
              Concluídos ({doneCount})
            </button>
          </div>

          {/* Two Side-by-Side Featured Gradient Cards */}
          {featuredTwo.length > 0 ? (
            <div className="featured-cards-grid">
              {featuredTwo.map((mod, idx) => {
                const Icon = ICONS[mod.id] || BookOpen;
                const isGreen = idx === 0;
                const isSelected = mod.id === selectedMod.id;
                const isDone = completedIds.includes(mod.id);
                const ticks = isGreen ? TICK_HEIGHTS_A : TICK_HEIGHTS_B;

                return (
                  <div
                    key={mod.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedId(mod.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(mod.id);
                      }
                    }}
                    className={`tendr-card ${
                      isGreen ? 'tendr-card-green' : 'tendr-card-dark'
                    } ${isSelected ? 'is-selected' : ''}`}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div className="tendr-card-head">
                        <span className="glass-avatar">
                          <Icon size={17} />
                        </span>
                        <div style={{ minWidth: 0 }}>
                          <div className="tendr-card-title">{mod.shortTitle}</div>
                          <div className="tendr-card-sub">{mod.folder}</div>
                        </div>
                      </div>

                      <span className="glass-pill">
                        <span
                          style={{
                            width: 6,
                            height: 6,
                            borderRadius: '50%',
                            background: isDone ? '#a7e352' : '#ffffff',
                          }}
                        />
                        {isDone
                          ? 'Concluído · Revisar'
                          : isGreen
                          ? 'Próximo passo · Recomendado'
                          : 'Laboratório interativo'}
                      </span>

                      <p className="tendr-card-quote">&ldquo;{mod.description}&rdquo;</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      <div className="tendr-card-metric-row">
                        <span className="tendr-card-big">
                          {String(mod.filesCount).padStart(2, '0')}
                        </span>
                        <span className="tendr-card-meta">
                          {mod.filesCount === 1 ? 'arquivo .go' : 'arquivos .go'} · {mod.tags.length} tópicos
                        </span>
                      </div>

                      <div className="tick-ruler" aria-hidden="true">
                        {ticks.map((h, tIdx) => (
                          <span
                            key={tIdx}
                            className={`tick-bar ${!isGreen && tIdx > 12 ? 'dim' : ''}`}
                            style={{ height: `${h}px` }}
                          />
                        ))}
                      </div>

                      <div className="tendr-card-footer">
                        <span>{mod.tags[0]}</span>
                        <Link
                          to={mod.path}
                          className="tendr-card-link"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Abrir lab <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: 10,
                minHeight: 240,
              }}
            >
              <CheckCircle2 size={32} color="#57a717" />
              <div style={{ fontSize: 16, fontWeight: 600 }}>
                {queueTab === 'pending'
                  ? 'Todos os módulos foram concluídos!'
                  : 'Nenhum módulo concluído ainda'}
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 320 }}>
                {queueTab === 'pending'
                  ? 'Parabéns! Você completou toda a trilha prática de Go-Lang.'
                  : 'Explore um módulo e marque como estudado para acompanhar seu progresso.'}
              </p>
              {queueTab === 'pending' && doneCount > 0 && (
                <button type="button" className="btn btn-sm" onClick={onResetProgress}>
                  <RotateCcw size={13} /> Zerar progresso
                </button>
              )}
            </div>
          )}
        </div>

        {/* ================= COLUMN 2 (MIDDLE) ================= */}
        <div className="bento-col-mid">
          {/* Top Mini-KPI Cards */}
          <div className="mini-kpi-grid">
            <div className="mini-kpi-card">
              <span className="mini-icon-circle">
                <FileCode2 size={16} />
              </span>
              <div>
                <div className="mini-kpi-label">Arquivos fonte</div>
                <div className="mini-kpi-bottom">
                  <div>
                    <span className="mini-kpi-val">{totalFiles}</span>
                    <span className="mini-kpi-unit">.go</span>
                  </div>
                  <div className="dot-matrix" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span className="dim" />
                    <span />
                    <span />
                    <span className="dim" />
                    <span className="dim" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mini-kpi-card">
              <span className="mini-icon-circle">
                <Sparkles size={16} />
              </span>
              <div>
                <div className="mini-kpi-label">Concluídos</div>
                <div className="mini-kpi-bottom">
                  <div>
                    <span className="mini-kpi-val">{doneCount}</span>
                    <span className="mini-kpi-unit">/ {total}</span>
                  </div>
                  <div className="rating-dots" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className={dotIdx < Math.ceil((doneCount / total) * 5) ? '' : 'dim'}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity / Quick Modules Feed */}
          <div className="activity-card">
            {activityFeed.map((mod, idx) => {
              const Icon = ICONS[mod.id] || BookOpen;
              const isDone = completedIds.includes(mod.id);
              const isSelected = mod.id === selectedMod.id;

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedId(mod.id)}
                  className={`activity-row ${isSelected ? 'selected' : ''}`}
                >
                  <div className="activity-left">
                    <span className="activity-icon">
                      <Icon size={14} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="activity-title">{mod.shortTitle}</div>
                      <div className="activity-sub">
                        {mod.filesCount} {mod.filesCount === 1 ? 'arquivo' : 'arquivos'} · {mod.tags[0]}
                      </div>
                    </div>
                  </div>

                  {isDone ? (
                    <span className="status-chip status-chip-done">Concluído</span>
                  ) : idx === 1 ? (
                    <span
                      className="status-chip status-chip-dark"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(mod.path);
                      }}
                    >
                      Abrir
                    </span>
                  ) : idx === 0 ? (
                    <span className="status-chip status-chip-white">
                      <span style={{ color: '#7c6cf6' }}>✦</span> Interativo
                    </span>
                  ) : (
                    <span className="status-chip status-chip-white">
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: '#e8835c',
                        }}
                      />
                      Prático
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Resolved / Study Curve Spline Chart Card */}
          <div className="chart-card">
            <div className="chart-header">
              <span className="chart-title">Ritmo da Trilha</span>
              <span className="chart-pill">
                <span className="pulse-dot" />
                {total} pastas
              </span>
            </div>
            <p className="chart-sub">
              Complexidade prática e arquivos Go ao longo dos módulos do repositório
            </p>
            <div className="chart-big-val">
              {pct}
              <span style={{ fontSize: 15, color: 'var(--text-muted)', marginLeft: 3 }}>%</span>
            </div>

            <svg
              viewBox="0 0 280 112"
              width="100%"
              height="112"
              role="img"
              aria-label="Curva de progresso dos módulos Go-Lang"
              style={{ overflow: 'visible', marginTop: 4 }}
            >
              {/* Subtle horizontal gridlines */}
              {[20, 48, 76].map((y) => (
                <line
                  key={y}
                  x1="24"
                  y1={y}
                  x2="270"
                  y2={y}
                  stroke="#eef0eb"
                  strokeWidth="1"
                />
              ))}

              {/* Y-axis labels */}
              <text x="2" y="24" fontSize="9.5" fill="#9a9e98">100</text>
              <text x="6" y="52" fontSize="9.5" fill="#9a9e98">50</text>
              <text x="11" y="80" fontSize="9.5" fill="#9a9e98">0</text>

              {/* Dashed vertical peak drop-line */}
              <line
                x1="158"
                y1="24"
                x2="158"
                y2="88"
                stroke="#96d463"
                strokeWidth="1.3"
                strokeDasharray="3 3"
              />

              {/* Faded tail left */}
              <path
                d="M 28 74 C 48 70, 56 54, 78 52"
                fill="none"
                stroke="#d8dbd5"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              {/* Active dark center spline */}
              <path
                d="M 78 52 C 106 50, 130 24, 158 24 C 186 24, 202 58, 224 54"
                fill="none"
                stroke="#151814"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Faded tail right */}
              <path
                d="M 224 54 C 242 50, 254 36, 266 30"
                fill="none"
                stroke="#d8dbd5"
                strokeWidth="2.2"
                strokeLinecap="round"
              />

              {/* Nodes */}
              <circle cx="78" cy="52" r="3.5" fill="#ffffff" stroke="#151814" strokeWidth="2" />
              <circle cx="224" cy="54" r="3.5" fill="#151814" />

              {/* Highlighted lime-green peak node */}
              <circle cx="158" cy="24" r="9" fill="rgba(150, 212, 99, 0.28)" />
              <circle cx="158" cy="24" r="4.5" fill="#57a717" stroke="#ffffff" strokeWidth="2" />

              {/* X-axis labels */}
              <text x="34" y="104" fontSize="10" fill="#888c87">01 Intro</text>
              <text x="104" y="104" fontSize="10" fill="#888c87">03 OOP</text>
              <text x="166" y="104" fontSize="10" fill="#151814" fontWeight="600">05 JSON</text>
              <text x="234" y="104" fontSize="10" fill="#888c87">TUI</text>
            </svg>
          </div>
        </div>

        {/* ================= COLUMN 3 (RIGHT FULL-HEIGHT GREEN PANEL) ================= */}
        <aside className="spotlight-panel" aria-label="Detalhes do módulo selecionado">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* Header */}
            <div className="spotlight-header">
              <div className="tendr-card-head">
                <span className="glass-avatar" style={{ width: 42, height: 42 }}>
                  <SelectedIcon size={19} />
                </span>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#ffffff' }}>
                    {selectedMod.shortTitle}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.78)', fontFamily: 'var(--font-mono)' }}>
                    {selectedMod.folder}
                  </div>
                </div>
              </div>

              <Link
                to={selectedMod.path}
                className="glass-avatar"
                title={`Abrir ${selectedMod.title}`}
              >
                <ArrowUpRight size={17} />
              </Link>
            </div>

            {/* Metric & Semi-Circular Gauge Row */}
            <div className="spotlight-metrics">
              <div>
                <div className="spotlight-timer-label">Laboratório selecionado</div>
                <div className="spotlight-timer-val">
                  {String(selectedMod.filesCount).padStart(2, '0')}
                  <span style={{ fontSize: 16, fontWeight: 400, marginLeft: 5, opacity: 0.85 }}>
                    {selectedMod.filesCount === 1 ? 'arquivo' : 'arquivos'}
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.78)', marginTop: 2 }}>
                  {selectedMod.tags.length} conceitos · Go 1.21+
                </div>
              </div>

              {/* Semi-circular arc gauge */}
              <div style={{ textAlign: 'center', width: 110 }}>
                <svg viewBox="0 0 110 64" width="110" height="64">
                  <path
                    d="M 14 54 A 41 41 0 0 1 96 54"
                    fill="none"
                    stroke="rgba(255,255,255,0.24)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={
                      isSelectedDone
                        ? 'M 14 54 A 41 41 0 0 1 96 54'
                        : 'M 14 54 A 41 41 0 0 1 68 15'
                    }
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={isSelectedDone ? 96 : 68}
                    cy={isSelectedDone ? 54 : 15}
                    r="5"
                    fill="#ffffff"
                  />
                  <text
                    x="55"
                    y="45"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="14"
                    fontWeight="600"
                  >
                    {isSelectedDone ? '100%' : 'Pronto'}
                  </text>
                  <text
                    x="55"
                    y="59"
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.78)"
                    fontSize="10"
                  >
                    {isSelectedDone ? 'Concluído' : 'Em estudo'}
                  </text>
                </svg>
              </div>
            </div>

            {/* Split Handoff Bar */}
            <div className="handoff-split">
              <div className="handoff-split-labels">
                <span>Código fonte real</span>
                <span>Simulação ao vivo</span>
              </div>
              <div className="handoff-split-bar">
                <div className="handoff-split-item">
                  <Check size={13} />
                  <span>{selectedMod.filesCount} arquivos Go</span>
                </div>
                <span className="handoff-split-divider" />
                <div className="handoff-split-item">
                  <Terminal size={13} />
                  <span>Terminal interativo</span>
                </div>
              </div>
            </div>

            {/* Sub-tabs */}
            <div className="spotlight-subtabs">
              <button
                type="button"
                className={`spotlight-subtab ${panelTab === 'summary' ? 'active' : ''}`}
                onClick={() => setPanelTab('summary')}
              >
                Resumo
              </button>
              <button
                type="button"
                className={`spotlight-subtab ${panelTab === 'topics' ? 'active' : ''}`}
                onClick={() => setPanelTab('topics')}
              >
                Tópicos
              </button>
              <button
                type="button"
                className={`spotlight-subtab ${panelTab === 'folder' ? 'active' : ''}`}
                onClick={() => setPanelTab('folder')}
              >
                Fontes · {selectedMod.filesCount}
              </button>
            </div>

            {/* Frosted Summary Card */}
            <div className="frosted-summary">
              <div className="frosted-summary-head">
                <span>Resumo do módulo</span>
                <span className="glass-pill" style={{ padding: '3px 9px', fontSize: 11 }}>
                  • {selectedMod.title.split('.')[0]}
                </span>
              </div>

              {panelTab === 'summary' && (
                <p className="frosted-summary-text">{selectedMod.description}</p>
              )}

              {panelTab === 'topics' && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, paddingTop: 2 }}>
                  {selectedMod.tags.map((tag) => (
                    <span key={tag} className="glass-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {panelTab === 'folder' && (
                <div style={{ fontSize: 13, lineHeight: 1.6, color: '#ffffff' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', opacity: 0.9, marginBottom: 6 }}>
                    {selectedMod.folder}
                  </div>
                  <div style={{ opacity: 0.85 }}>
                    Contém {selectedMod.filesCount}{' '}
                    {selectedMod.filesCount === 1 ? 'arquivo fonte' : 'arquivos fonte'} com
                    destaque de sintaxe Go e simulador interativo dedicado.
                  </div>
                </div>
              )}
            </div>

            {/* White Tip / Draft Card */}
            <div className="white-draft-box">
              <div className="white-draft-label">
                <Sparkles size={12} />
                Dica prática · {selectedMod.shortTitle}
              </div>
              <p className="white-draft-text">
                &ldquo;{MODULE_TIPS[selectedMod.id] || selectedMod.description}&rdquo;
              </p>
            </div>
          </div>

          {/* Floating White Bottom Action Pill Bar */}
          <div className="floating-action-bar">
            <Link to={selectedMod.path} className="fab-primary">
              <Zap size={13} />
              Abrir lab
            </Link>
            <button
              type="button"
              className="fab-ghost"
              onClick={() => onToggleComplete(selectedMod.id)}
            >
              <Check size={14} />
              {isSelectedDone ? 'Concluído' : 'Concluir'}
            </button>
            <button
              type="button"
              className="fab-ghost"
              onClick={handleCycleNext}
              title="Ver próximo módulo no painel"
            >
              <RotateCcw size={13} />
              Próximo
            </button>
          </div>
        </aside>
      </div>

      {/* Complete Module Catalog Row below the Bento Grid */}
      <section style={{ marginTop: 6 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <h2 style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ink)' }}>
            Todas as pastas do repositório ({MODULES.length})
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="pill pill-green">
              {doneCount} de {total} concluídos
            </span>
            {doneCount > 0 && (
              <button type="button" className="btn btn-sm" onClick={onResetProgress}>
                <RotateCcw size={12} />
                Zerar progresso
              </button>
            )}
          </div>
        </div>

        <div className="grid-3">
          {MODULES.map((mod) => {
            const isDone = completedIds.includes(mod.id);
            const Icon = ICONS[mod.id] || BookOpen;
            return (
              <Link key={mod.id} to={mod.path} className="module-card">
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <span className="pill" style={{ fontFamily: 'var(--font-mono)' }}>
                      <Icon size={12} />
                      {mod.folder}
                    </span>
                    {isDone && (
                      <span className="status-chip status-chip-done">
                        <Check size={11} /> Feito
                      </span>
                    )}
                  </div>

                  <h3 style={{ fontSize: 15.5, fontWeight: 600, marginBottom: 6, color: 'var(--ink)' }}>
                    {mod.title}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {mod.description}
                  </p>
                </div>

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                    {mod.tags.map((tag) => (
                      <span key={tag} className="pill" style={{ fontSize: 11 }}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 12.5,
                      color: 'var(--ink)',
                      fontWeight: 600,
                      paddingTop: 10,
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        color: 'var(--text-muted)',
                        fontWeight: 500,
                      }}
                    >
                      <FileCode2 size={13} />
                      {mod.filesCount} {mod.filesCount === 1 ? 'arquivo' : 'arquivos'}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      Abrir laboratório <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
