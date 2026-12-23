import React, { useState } from 'react';
import {
  ShieldAlert,
  FlaskConical,
  Play,
  Plus,
  CheckCircle2,
  XCircle,
  Bug,
} from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const DEFAULT_CASES = [
  { nome: 'divisão exata', a: 10, b: 2, esperado: 5, querErro: false },
  { nome: 'número decimal', a: 7.5, b: 3, esperado: 2.5, querErro: false },
  { nome: 'divisão negativa', a: -12, b: 4, esperado: -3, querErro: false },
  { nome: 'divisão por zero', a: 10, b: 0, esperado: 0, querErro: true },
];

export default function ErrosTestesPage({ completed, onToggleComplete }) {
  const [activeTab, setActiveTab] = useState('erros');

  // 1. Errors lab
  const [saldo, setSaldo] = useState(100);
  const [valorSaque, setValorSaque] = useState(150);

  // 2. Table-Driven Tests lab
  const [cases, setCases] = useState(DEFAULT_CASES);
  const [injectBug, setInjectBug] = useState(false);
  const [newName, setNewName] = useState('');
  const [newA, setNewA] = useState('20');
  const [newB, setNewB] = useState('4');
  const [newExp, setNewExp] = useState('5');
  const [ranTests, setRanTests] = useState(true);

  // Compute Sacar(saldo, valorSaque)
  let errKind = 'ok';
  let errOutput = [];
  let errHighlight = [18, 30];

  if (valorSaque <= 0) {
    errKind = 'invalido';
    errOutput = [
      { type: 'err', text: 'Erro inesperado: operação sacar: valor deve ser maior que zero' },
      { type: 'warn', text: 'errors.Is(err, ErrValorInvalido) == true' },
    ];
    errHighlight = [13, 14, 28];
  } else if (valorSaque > saldo) {
    errKind = 'saldo';
    errOutput = [
      {
        type: 'err',
        text: `Alerta de saldo: saque de R$${Number(valorSaque).toFixed(2)} negado: saldo insuficiente`,
      },
      { type: 'warn', text: 'errors.Is(err, ErrSaldoInsuficiente) == true' },
    ];
    errHighlight = [16, 17, 24, 25];
  } else {
    errKind = 'ok';
    errOutput = [
      {
        type: 'ok',
        text: `Saque aprovado! Novo saldo: R$${(saldo - valorSaque).toFixed(2)}`,
      },
      'err == nil',
    ];
  }

  // Evaluate Table-Driven Tests
  const results = cases.map((tc) => {
    const gotErr = tc.b === 0;
    const gotVal = gotErr ? 0 : injectBug ? tc.a / tc.b + 1 : tc.a / tc.b;

    if (tc.querErro) {
      const pass = gotErr;
      return {
        ...tc,
        pass,
        msg: pass ? 'PASS' : `FAIL: esperava ErrDivisaoPorZero, recebeu ${gotVal}`,
      };
    }

    if (gotErr) {
      return { ...tc, pass: false, msg: 'FAIL: erro inesperado: divisão por zero' };
    }

    const pass = Math.abs(gotVal - tc.esperado) < 1e-9;
    return {
      ...tc,
      pass,
      msg: pass
        ? 'PASS'
        : `FAIL: Dividir(${tc.a}, ${tc.b}) = ${gotVal}; esperado ${tc.esperado}`,
    };
  });

  const passedCount = results.filter((r) => r.pass).length;
  const allPassed = passedCount === results.length;

  const testTerminalLines = ranTests
    ? [
        { prompt: true, text: 'go test -v ./conteudos/08-erros-e-testes/testes' },
        '=== RUN   TestDividir',
        ...results.map((r) => ({
          type: r.pass ? 'ok' : 'err',
          text: `--- ${r.pass ? 'PASS' : 'FAIL'}: TestDividir/${r.nome.replace(/\s+/g, '_')} (0.00s)${
            r.pass ? '' : `\n    calc_test.go:30: ${r.msg}`
          }`,
        })),
        {
          type: allPassed ? 'ok' : 'err',
          text: allPassed
            ? 'PASS\nok  \tconteudos/08-erros-e-testes/testes\t0.004s'
            : 'FAIL\nFAIL\tconteudos/08-erros-e-testes/testes\t0.004s',
        },
      ]
    : [];

  return (
    <div>
      <ModuleHeader
        moduleId="08-erros-e-testes"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn ${activeTab === 'erros' ? 'active' : ''}`}
          onClick={() => setActiveTab('erros')}
        >
          erros/main.go
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'testes' ? 'active' : ''}`}
          onClick={() => setActiveTab('testes')}
        >
          testes/calc_test.go
        </button>
        <button
          type="button"
          className={`tab-btn ${activeTab === 'calc' ? 'active' : ''}`}
          onClick={() => setActiveTab('calc')}
        >
          testes/calc.go
        </button>
      </div>

      {activeTab === 'erros' ? (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <ShieldAlert size={18} color="#2e900d" />
                Inspetor de Erros (%w + errors.Is)
              </h2>
              <span className={`pill ${errKind === 'ok' ? 'pill-green' : 'pill-rose'}`}>
                {errKind === 'ok'
                  ? 'err == nil'
                  : errKind === 'saldo'
                  ? 'ErrSaldoInsuficiente'
                  : 'ErrValorInvalido'}
              </span>
            </div>

            <div className="grid-2" style={{ gap: 12, marginBottom: 14 }}>
              <div>
                <label className="field-label">Saldo inicial (R$)</label>
                <input
                  className="input"
                  type="number"
                  value={saldo}
                  onChange={(e) => setSaldo(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="field-label">Valor do saque (R$)</label>
                <input
                  className="input"
                  type="number"
                  value={valorSaque}
                  onChange={(e) => setValorSaque(Number(e.target.value))}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setSaldo(100);
                  setValorSaque(40);
                }}
              >
                Saque válido (R$40)
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setSaldo(100);
                  setValorSaque(150);
                }}
              >
                Saldo insuficiente (R$150)
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setSaldo(100);
                  setValorSaque(-10);
                }}
              >
                Valor inválido (-R$10)
              </button>
            </div>

            <TerminalBox command="go run ./conteudos/08-erros-e-testes/erros" lines={errOutput} />
          </div>

          <CodeViewer
            title="conteudos/08-erros-e-testes/erros/main.go"
            code={GO_SOURCES.erros}
            highlightLines={errHighlight}
          />
        </div>
      ) : (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <FlaskConical size={18} color="#2e900d" />
                Table-Driven Test Runner (go test -v)
              </h2>
              <span className={`pill ${allPassed ? 'pill-green' : 'pill-rose'}`}>
                {passedCount}/{results.length} PASS
              </span>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setRanTests(true)}
              >
                <Play size={13} />
                Rodar go test -v
              </button>
              <button
                type="button"
                className={`btn btn-sm ${injectBug ? 'btn-danger' : ''}`}
                onClick={() => setInjectBug((v) => !v)}
              >
                <Bug size={13} />
                {injectBug ? 'Bug ativo (a/b + 1)' : 'Simular Bug em Dividir()'}
              </button>
            </div>

            {/* Test Cases List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
              {results.map((r, i) => (
                <div
                  key={i}
                  className="mem-box"
                  style={{
                    padding: '9px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 8,
                    borderColor: r.pass ? 'var(--border-subtle)' : '#d9384a',
                    background: r.pass ? 'var(--bg-subtle)' : '#fdecef',
                  }}
                >
                  <div style={{ fontSize: 12.5 }}>
                    <strong>{r.nome}</strong>{' '}
                    <span style={{ color: 'var(--text-muted)' }}>
                      ({r.a} / {r.b} → {r.querErro ? 'ErrDivisaoPorZero' : r.esperado})
                    </span>
                  </div>
                  {r.pass ? (
                    <span className="pill pill-green">
                      <CheckCircle2 size={12} /> PASS
                    </span>
                  ) : (
                    <span className="pill pill-rose">
                      <XCircle size={12} /> FAIL
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Add custom test case */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.3fr 0.6fr 0.6fr 0.7fr auto',
                gap: 6,
                marginBottom: 16,
              }}
            >
              <input
                className="input"
                placeholder="Nome do caso"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <input
                className="input"
                type="number"
                value={newA}
                onChange={(e) => setNewA(e.target.value)}
                title="Dividendo (a)"
              />
              <input
                className="input"
                type="number"
                value={newB}
                onChange={(e) => setNewB(e.target.value)}
                title="Divisor (b)"
              />
              <input
                className="input"
                type="number"
                value={newExp}
                onChange={(e) => setNewExp(e.target.value)}
                title="Esperado"
              />
              <button
                type="button"
                className="btn btn-primary"
                title="Adicionar caso de teste"
                onClick={() => {
                  const nome = newName.trim() || `caso ${cases.length + 1}`;
                  const bVal = Number(newB);
                  setCases((prev) => [
                    ...prev,
                    {
                      nome,
                      a: Number(newA),
                      b: bVal,
                      esperado: Number(newExp),
                      querErro: bVal === 0,
                    },
                  ]);
                  setNewName('');
                  setRanTests(true);
                }}
              >
                <Plus size={15} />
              </button>
            </div>

            <TerminalBox
              command="go test -v ./conteudos/08-erros-e-testes/testes"
              lines={testTerminalLines}
            />
          </div>

          <CodeViewer
            title={
              activeTab === 'calc'
                ? 'conteudos/08-erros-e-testes/testes/calc.go'
                : 'conteudos/08-erros-e-testes/testes/calc_test.go'
            }
            code={activeTab === 'calc' ? GO_SOURCES.testesCalc : GO_SOURCES.testesSuite}
            highlightLines={activeTab === 'calc' ? [7, 8, 9, 10] : [20, 21, 22, 31, 32]}
          />
        </div>
      )}

      <ModuleFooterNav moduleId="08-erros-e-testes" />
    </div>
  );
}
