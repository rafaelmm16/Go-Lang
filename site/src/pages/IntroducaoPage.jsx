import React, { useState } from 'react';
import { Play, RotateCcw, Plus, Trash2, Calculator } from 'lucide-react';
import CodeViewer from '../components/CodeViewer';
import TerminalBox from '../components/TerminalBox';
import { ModuleHeader, ModuleFooterNav } from '../components/ModuleChrome';
import { GO_SOURCES } from '../data/modules';

const TABS = [
  { id: 'basico', label: 'basico/main.go' },
  { id: 'variaveis', label: 'variaveis/variaveis.go' },
  { id: 'condicoes', label: 'condicoes/condicoes.go' },
  { id: 'repeticao', label: 'repeticao/repeticao.go' },
  { id: 'funcoes', label: 'funcoes/funcoes.go' },
  { id: 'calculadora', label: 'calculadora/calculadora.go' },
];

export default function IntroducaoPage({ completed, onToggleComplete }) {
  const [activeTab, setActiveTab] = useState('basico');

  // 1. basico
  const [loopLimit, setLoopLimit] = useState(10);
  const [basicoOut, setBasicoOut] = useState([]);

  // 2. variaveis
  const [constName, setConstName] = useState('rafael');
  const [constIdade, setConstIdade] = useState(25);
  const [name2, setName2] = useState('teste');
  const [name3, setName3] = useState('');

  // 3. condicoes
  const [condName, setCondName] = useState('rafaell');

  // 4. repeticao
  const [forLimit, setForLimit] = useState(10);
  const [pessoasSlice, setPessoasSlice] = useState([
    { nome: 'Carlos', idade: 14 },
    { nome: 'Maria', idade: 22 },
    { nome: 'Clara', idade: 36 },
  ]);
  const [newSliceNome, setNewSliceNome] = useState('');
  const [newSliceIdade, setNewSliceIdade] = useState('20');

  // 5. funcoes
  const [funcInputName, setFuncInputName] = useState('rafael');
  const [funcRetName, setFuncRetName] = useState('Rafael');
  const [funcRetAge, setFuncRetAge] = useState(25);

  // 6. calculadora
  const [num1, setNum1] = useState('12');
  const [num2, setNum2] = useState('4');
  const [operator, setOperator] = useState('+');

  const runBasico = () => {
    const out = [];
    let indice = 0;
    const safeLimit = Math.max(1, Math.min(25, Number(loopLimit) || 10));
    while (true) {
      out.push(`Indice atual: ${indice}`);
      indice = indice + 1;
      if (indice > safeLimit) {
        out.push({ type: 'warn', text: `Loop passou de ${safeLimit}` });
        out.push({ type: 'ok', text: 'Bom dia' });
        break;
      }
    }
    setBasicoOut(out);
  };

  // Condicoes branch computation
  const condBranch =
    condName === 'rafael' ? 'if' : condName === 'rafaell' ? 'elseif' : 'else';
  const condOutput = [
    'hi',
    condBranch === 'if'
      ? { type: 'ok', text: `É vdd ${condName}` }
      : condBranch === 'elseif'
      ? { type: 'ok', text: `É vdd 2 ${condName}` }
      : { type: 'err', text: 'É falso' },
  ];
  const condHighlight = condBranch === 'if' ? [10, 11] : condBranch === 'elseif' ? [12, 13] : [14, 15];

  // Repeticao output
  const repeticaoOutput = [
    'hi',
    ...Array.from({ length: Math.min(15, Math.max(1, Number(forLimit) || 1)) }, (_, i) => `Número:  ${i}`),
    ...pessoasSlice.map(
      (p, i) => ({ type: 'ok', text: `Ola ${p.nome}, posição: ${i} e idade ${p.idade}` })
    ),
  ];

  // Funcoes output
  const funcoesOutput = [
    'hi',
    `Recebi:  ${funcInputName}`,
    { type: 'warn', text: 'Valor dentro da func  (cópia local alterada!)' },
    { type: 'ok', text: `${funcInputName}  (original na main intacto!)` },
    `Pessoa ${funcRetName}`,
    `Idade ${funcRetAge}`,
  ];

  // Calculadora output
  const n1 = parseFloat(num1);
  const n2 = parseFloat(num2);
  let calcLines = [
    'Calculadora em Go',
    '==================',
    `Digite o primeiro número: ${num1 || '0'}`,
    `Digite o segundo número: ${num2 || '0'}`,
    `Digite o operador (+, -, *, /): ${operator}`,
  ];
  let calcHighlight = [];
  if (Number.isNaN(n1) || Number.isNaN(n2)) {
    calcLines.push({ type: 'err', text: 'Digite números válidos para simular.' });
  } else {
    switch (operator) {
      case '+':
        calcLines.push({ type: 'ok', text: `Resultado: ${(n1 + n2).toFixed(6)}` });
        calcHighlight = [26, 27];
        break;
      case '-':
        calcLines.push({ type: 'ok', text: `Resultado: ${(n1 - n2).toFixed(6)}` });
        calcHighlight = [28, 29];
        break;
      case '*':
        calcLines.push({ type: 'ok', text: `Resultado: ${(n1 * n2).toFixed(6)}` });
        calcHighlight = [30, 31];
        break;
      case '/':
        if (n2 !== 0) {
          calcLines.push({ type: 'ok', text: `Resultado: ${(n1 / n2).toFixed(6)}` });
          calcHighlight = [32, 33, 34];
        } else {
          calcLines.push({ type: 'err', text: 'Erro: Divisão por zero!' });
          calcLines.push({ type: 'warn', text: 'os.Exit(0) encerrado' });
          calcHighlight = [35, 36, 37];
        }
        break;
      default:
        calcLines.push({ type: 'err', text: 'Operador inválido!' });
        calcLines.push({ type: 'warn', text: 'os.Exit(0) encerrado' });
        calcHighlight = [39, 40, 41];
    }
  }

  return (
    <div>
      <ModuleHeader
        moduleId="01-introducao"
        completed={completed}
        onToggleComplete={onToggleComplete}
      />

      <div className="tabs">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'basico' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Simulador: Loop infinito + break</h2>
              <span className="pill pill-cyan">for true</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 16 }}>
              Em Go não existe <code style={{ color: '#38bdf8' }}>while</code>: usamos{' '}
              <code style={{ color: '#38bdf8' }}>for true</code> e saímos com{' '}
              <code style={{ color: '#38bdf8' }}>break</code> quando{' '}
              <code>indice &gt; {loopLimit}</code>.
            </p>

            <div style={{ marginBottom: 16 }}>
              <label className="field-label">
                Condição de parada: <code>indice &gt; {loopLimit}</code>
              </label>
              <input
                type="range"
                min={1}
                max={20}
                value={loopLimit}
                onChange={(e) => setLoopLimit(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
              <button type="button" className="btn btn-primary" onClick={runBasico}>
                <Play size={15} />
                Executar main()
              </button>
              <button type="button" className="btn" onClick={() => setBasicoOut([])}>
                <RotateCcw size={15} />
                Limpar
              </button>
            </div>

            <TerminalBox
              command="go run ./conteudos/01-introducao/basico"
              lines={basicoOut}
              emptyText="Clique em 'Executar main()' para rodar o loop e chamar DizBomdia()."
            />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/basico/main.go"
            code={GO_SOURCES.basico}
            highlightLines={basicoOut.length > 0 ? [12, 15, 19, 22] : []}
          />
        </div>
      )}

      {activeTab === 'variaveis' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Inspetor de Variáveis e Zero Value</h2>
              <span className="pill pill-cyan">var / const / :=</span>
            </div>

            <div className="grid-2" style={{ gap: 12, marginBottom: 16 }}>
              <div>
                <label className="field-label">const name string</label>
                <input
                  className="input"
                  value={constName}
                  onChange={(e) => setConstName(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">const idade int</label>
                <input
                  className="input"
                  type="number"
                  value={constIdade}
                  onChange={(e) => setConstIdade(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="field-label">name2 := (inferência)</label>
                <input
                  className="input"
                  value={name2}
                  onChange={(e) => setName2(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">var name3 string (zero value = &quot;&quot;)</label>
                <input
                  className="input"
                  placeholder='"" (vazio por padrão)'
                  value={name3}
                  onChange={(e) => setName3(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <span className="pill pill-cyan">name: string</span>
              <span className="pill pill-amber">idade: int</span>
              <span className="pill pill-green">name2: string (%T)</span>
              <span className="pill">name3: {name3 === '' ? '"" (Zero Value)' : `"${name3}"`}</span>
            </div>

            <TerminalBox
              command="go run ./conteudos/01-introducao/variaveis"
              lines={[
                `ola ${constName} ${constIdade}`,
                `ola ${name2}`,
                `ola ${name3}`,
                { type: 'ok', text: `string ${name2}` },
              ]}
            />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/variaveis/variaveis.go"
            code={GO_SOURCES.variaveis}
            highlightLines={[6, 8, 12, 15, 22]}
          />
        </div>
      )}

      {activeTab === 'condicoes' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Avaliador if / else if / else</h2>
              <span className="pill pill-cyan">Ramo ativo: {condBranch}</span>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="field-label">Valor de name :=</label>
              <input
                className="input"
                value={condName}
                onChange={(e) => setCondName(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <button type="button" className="btn btn-sm" onClick={() => setCondName('rafael')}>
                Testar &quot;rafael&quot; (if)
              </button>
              <button type="button" className="btn btn-sm" onClick={() => setCondName('rafaell')}>
                Testar &quot;rafaell&quot; (else if)
              </button>
              <button type="button" className="btn btn-sm" onClick={() => setCondName('gopher')}>
                Testar &quot;gopher&quot; (else)
              </button>
            </div>

            <TerminalBox command="go run ./conteudos/01-introducao/condicoes" lines={condOutput} />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/condicoes/condicoes.go"
            code={GO_SOURCES.condicoes}
            highlightLines={condHighlight}
          />
        </div>
      )}

      {activeTab === 'repeticao' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Slices e for i, v := range</h2>
              <span className="pill pill-cyan">{pessoasSlice.length} itens no slice</span>
            </div>

            <div style={{ marginBottom: 14 }}>
              <label className="field-label">Laço tradicional: for i := 0; i &lt; {forLimit}; i++</label>
              <input
                type="range"
                min={1}
                max={12}
                value={forLimit}
                onChange={(e) => setForLimit(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <input
                className="input"
                placeholder="Nome (ex: Ana)"
                value={newSliceNome}
                onChange={(e) => setNewSliceNome(e.target.value)}
              />
              <input
                className="input"
                type="number"
                style={{ maxWidth: 90 }}
                value={newSliceIdade}
                onChange={(e) => setNewSliceIdade(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!newSliceNome.trim()) return;
                  setPessoasSlice((prev) => [
                    ...prev,
                    { nome: newSliceNome.trim(), idade: Number(newSliceIdade) || 0 },
                  ]);
                  setNewSliceNome('');
                }}
              >
                <Plus size={15} />
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              {pessoasSlice.map((p, idx) => (
                <span key={idx} className="pill">
                  [{idx}] {p.nome} ({p.idade})
                  {pessoasSlice.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPessoasSlice((prev) => prev.filter((_, i) => i !== idx))
                      }
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#fb7185',
                        cursor: 'pointer',
                        display: 'inline-flex',
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </span>
              ))}
            </div>

            <TerminalBox command="go run ./conteudos/01-introducao/repeticao" lines={repeticaoOutput} />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/repeticao/repeticao.go"
            code={GO_SOURCES.repeticao}
            highlightLines={[9, 10, 13, 17, 18]}
          />
        </div>
      )}

      {activeTab === 'funcoes' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Escopo e Múltiplos Retornos</h2>
              <span className="pill pill-cyan">(string, int)</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, marginBottom: 14 }}>
              Em Go, argumentos são passados <strong>por valor</strong> (cópia). Alterar{' '}
              <code>name</code> dentro de <code>NewUser</code> não modifica o <code>name</code> da{' '}
              <code>main()</code>.
            </p>

            <div className="grid-3" style={{ gap: 10, marginBottom: 16 }}>
              <div>
                <label className="field-label">name na main()</label>
                <input
                  className="input"
                  value={funcInputName}
                  onChange={(e) => setFuncInputName(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Retorno 1 (string)</label>
                <input
                  className="input"
                  value={funcRetName}
                  onChange={(e) => setFuncRetName(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Retorno 2 (int)</label>
                <input
                  className="input"
                  type="number"
                  value={funcRetAge}
                  onChange={(e) => setFuncRetAge(Number(e.target.value))}
                />
              </div>
            </div>

            <TerminalBox command="go run ./conteudos/01-introducao/funcoes" lines={funcoesOutput} />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/funcoes/funcoes.go"
            code={GO_SOURCES.funcoes}
            highlightLines={[6, 8, 10, 17, 18]}
          />
        </div>
      )}

      {activeTab === 'calculadora' && (
        <div className="grid-2">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">
                <Calculator size={18} color="#00add8" />
                Calculadora Interativa em Go
              </h2>
              <span className="pill pill-cyan">switch + float64</span>
            </div>

            <div className="grid-3" style={{ gap: 10, marginBottom: 14 }}>
              <div>
                <label className="field-label">num1 (float64)</label>
                <input
                  className="input"
                  type="number"
                  step="any"
                  value={num1}
                  onChange={(e) => setNum1(e.target.value)}
                />
              </div>
              <div>
                <label className="field-label">Operador</label>
                <select
                  className="select"
                  value={operator}
                  onChange={(e) => setOperator(e.target.value)}
                >
                  <option value="+">+ (Soma)</option>
                  <option value="-">- (Subtração)</option>
                  <option value="*">* (Multiplicação)</option>
                  <option value="/">/ (Divisão)</option>
                  <option value="%">% (Inválido)</option>
                </select>
              </div>
              <div>
                <label className="field-label">num2 (float64)</label>
                <input
                  className="input"
                  type="number"
                  step="any"
                  value={num2}
                  onChange={(e) => setNum2(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setNum1('10');
                  setNum2('0');
                  setOperator('/');
                }}
              >
                Testar Divisão por Zero
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setNum1('7.5');
                  setNum2('3');
                  setOperator('*');
                }}
              >
                7.5 * 3
              </button>
            </div>

            <TerminalBox command="go run ./conteudos/01-introducao/calculadora" lines={calcLines} />
          </div>

          <CodeViewer
            title="conteudos/01-introducao/calculadora/calculadora.go"
            code={GO_SOURCES.calculadora}
            highlightLines={calcHighlight}
          />
        </div>
      )}

      <ModuleFooterNav moduleId="01-introducao" />
    </div>
  );
}
