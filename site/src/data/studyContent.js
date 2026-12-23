export const STUDY_CONTENT = {
  '01-introducao': {
    concepts: [
      {
        title: 'Zero Values automáticos',
        body: 'Variáveis declaradas com var sem inicialização nunca ficam "lixo de memória": string nasce "", int nasce 0 e bool nasce false.',
      },
      {
        title: 'Declaração curta (:=)',
        body: 'Dentro de funções, := infere o tipo automaticamente. Fora de funções (escopo de pacote), use sempre var ou const.',
      },
      {
        title: 'Apenas o laço for',
        body: 'Go não possui while nem do-while. Um único for cobre contador tradicional, loop condicional (for x < 10), loop infinito (for {}) e iteração com range.',
      },
    ],
    tips: [
      'Use _ (blank identifier) para descartar valores não utilizados, como o índice em for _, v := range slice.',
      'No switch do Go, não é necessário escrever break em cada case — a parada é automática.',
    ],
    quiz: [
      {
        question: 'Qual é o valor inicial (zero value) de uma variável declarada como `var nome string` em Go?',
        options: ['nil', '"" (string vazia)', 'undefined', 'Erro de compilação'],
        answer: 1,
        explanation: 'Em Go, toda string não inicializada recebe automaticamente o zero value "" (string vazia).',
      },
      {
        question: 'O que acontece quando você altera um parâmetro string recebido por valor dentro de uma função?',
        options: [
          'A variável original na main() também é alterada',
          'Apenas a cópia local dentro da função muda',
          'Go dispara um panic em tempo de execução',
          'É obrigatório usar const nos parâmetros',
        ],
        answer: 1,
        explanation: 'Go passa argumentos sempre por valor (cópia). Para alterar a variável original, é preciso passar um ponteiro.',
      },
    ],
  },

  '02-structs-e-ponteiros': {
    concepts: [
      {
        title: 'Operadores & e *',
        body: '&x obtém o endereço de memória de x (gera um ponteiro *T). *p desreferencia o ponteiro para ler ou gravar no endereço original.',
      },
      {
        title: 'Funções construtoras (New...)',
        body: 'Go não tem construtores de classe. A convenção idiomática é criar uma função NewPessoa(...) que devolve a struct já validada.',
      },
      {
        title: 'Slices de Structs',
        body: '[]Pessoa é uma estrutura dinâmica sobre um array interno, ideal para coleções tipadas com baixo overhead de memória.',
      },
    ],
    tips: [
      'Sempre verifique se um ponteiro não é nil antes de desreferenciar (*p), evitando nil pointer dereference.',
      'Prefira passar ponteiros (*Struct) quando precisar mutar o estado ou quando a struct for muito grande para copiar.',
    ],
    quiz: [
      {
        question: 'Qual operador retorna o endereço de memória de uma variável `idade`?',
        options: ['*idade', '&idade', '->idade', 'ref(idade)'],
        answer: 1,
        explanation: 'O operador & ("address-of") retorna o ponteiro (*int) apontando para o endereço de idade na memória.',
      },
      {
        question: 'Por que `HappyBirth(&i)` consegue alterar `i` na função `main()`?',
        options: [
          'Porque int é sempre global em Go',
          'Porque recebe *int e modifica diretamente o valor no endereço de memória',
          'Porque retorna um novo int implicitamente',
          'Porque structs compartilham memória por padrão',
        ],
        answer: 1,
        explanation: 'Ao receber *int e executar *i += 1, a função altera o dado diretamente no endereço original.',
      },
    ],
  },

  '03-oop-go': {
    concepts: [
      {
        title: 'Composição em vez de herança',
        body: 'Go não possui classes nem herança tradicional (extends). Comportamentos são anexados a structs via métodos com receptor.',
      },
      {
        title: 'Pointer Receiver (*Site)',
        body: 'Métodos com receptor ponteiro (s *Site) alteram os campos da struct original. Receptores por valor (s Site) operam em uma cópia.',
      },
      {
        title: 'Interfaces implícitas',
        body: 'Não existe a palavra-chave implements. Se um tipo possui todos os métodos exigidos por uma interface, ele a satisfaz automaticamente.',
      },
    ],
    tips: [
      'Mantenha interfaces pequenas (1 a 3 métodos), como io.Reader ou fmt.Stringer — isso facilita testes e mocks.',
      'Se um método de uma struct usa pointer receiver, por consistência use pointer receiver nos demais métodos dessa struct.',
    ],
    quiz: [
      {
        question: 'Como um tipo `*Pessoa` implementa a interface `Humano` em Go?',
        options: [
          'Declarando `type Pessoa implements Humano`',
          'Implementando todos os métodos definidos na interface Humano',
          'Importando o pacote `reflect/oop`',
          'Registrando a struct no `init()`',
        ],
        answer: 1,
        explanation: 'Em Go, a satisfação de interfaces é 100% implícita (structural typing).',
      },
      {
        question: 'Por que `CadastroCPF(r)` falha para `*Robo` no exemplo original?',
        options: [
          'Porque Robo tem dois campos string',
          'Porque *Robo não implementa o método Sente(string)',
          'Porque interfaces não aceitam ponteiros',
          'Porque Fala() retorna void',
        ],
        answer: 1,
        explanation: 'A interface Humano exige Fala(string) e Sente(string). Sem Sente, *Robo não satisfaz o contrato em tempo de compilação.',
      },
    ],
  },

  '04-get-e-api': {
    concepts: [
      {
        title: 'defer resp.Body.Close()',
        body: 'Garante que o socket/corpo HTTP seja fechado ao sair da função, evitando vazamento de conexões (file descriptor leak).',
      },
      {
        title: 'Biblioteca padrão robusta',
        body: 'O pacote net/http já inclui cliente HTTP/2, pooling de conexões e servidor de produção sem dependências externas.',
      },
      {
        title: 'io.ReadAll',
        body: 'Lê o stream resp.Body inteiro para um slice []byte, que pode ser convertido em string ou enviado ao json.Unmarshal.',
      },
    ],
    tips: [
      'Em produção, evite http.Get direto sem timeout: prefira &http.Client{Timeout: 10 * time.Second}.',
      'Sempre cheque err != nil ANTES de chamar defer resp.Body.Close(), pois resp pode ser nil quando ocorre erro de rede.',
    ],
    quiz: [
      {
        question: 'Qual é o papel de `defer resp.Body.Close()` após um `http.Get` bem-sucedido?',
        options: [
          'Cancelar a requisição imediatamente',
          'Fechar o corpo da resposta ao final da função, liberando a conexão',
          'Converter o corpo automaticamente para JSON',
          'Tentar a requisição novamente se falhar',
        ],
        answer: 1,
        explanation: 'defer agenda o fechamento para o retorno da função, permitindo o reuso da conexão TCP pelo pool do net/http.',
      },
      {
        question: 'Em Go, `http.Get` retorna erro quando a API responde HTTP 404 ou 500?',
        options: [
          'Sim, qualquer status >= 400 retorna err != nil',
          'Não, err só indica falha de transporte/rede; o status deve ser verificado em resp.StatusCode',
          'Apenas para status 500',
          'Sim, dispara panic',
        ],
        answer: 1,
        explanation: 'Respostas HTTP válidas (mesmo 404/500) retornam err == nil. Sempre cheque resp.StatusCode!',
      },
    ],
  },

  '05-json': {
    concepts: [
      {
        title: 'Struct Tags (`json:"..."`)',
        body: 'Metadados entre crases mapeiam chaves JSON (camelCase, snake_case ou maiúsculas como "Age") para campos exportados da struct.',
      },
      {
        title: 'Campos Exportados (Maiúscula)',
        body: 'O pacote encoding/json só consegue preencher campos que começam com letra maiúscula (exportados). Campos minúsculos são ignorados silenciosamente.',
      },
      {
        title: 'Ponteiro no json.Unmarshal',
        body: 'Sempre passe &users para json.Unmarshal(body, &users) para que a função consiga gravar os dados desserializados na variável.',
      },
    ],
    tips: [
      'Use `json:"campo,omitempty"` ao serializar (Marshal) para omitir campos com zero value.',
      'Para payloads grandes em streaming, prefira json.NewDecoder(resp.Body).Decode(&target) em vez de io.ReadAll + Unmarshal.',
    ],
    quiz: [
      {
        question: 'O que acontece se um campo da struct começar com letra minúscula (ex: `name string`) no `json.Unmarshal`?',
        options: [
          'Ele é preenchido normalmente se tiver struct tag',
          'O pacote encoding/json ignora o campo porque ele não é exportado',
          'O programa não compila',
          'Ele vira ponteiro automaticamente',
        ],
        answer: 1,
        explanation: 'Apenas campos exportados (inicial maiúscula) são visíveis via reflection para o pacote encoding/json.',
      },
      {
        question: 'Por que passamos `&users` e não `users` para `json.Unmarshal`?',
        options: [
          'Por convenção estética',
          'Para passar um ponteiro permitindo que Unmarshal preencha a variável original',
          'Porque slices não podem ser passados sem &',
          'Para ativar modo assíncrono',
        ],
        answer: 1,
        explanation: 'json.Unmarshal exige um ponteiro não-nil para gravar o resultado diretamente na memória do destino.',
      },
    ],
  },

  '06-organizacao': {
    concepts: [
      {
        title: 'go.mod e Module Path',
        body: 'O arquivo go.mod define o módulo raiz (ex: Consumer). Todos os imports internos usam esse prefixo: "Consumer/pkg/web".',
      },
      {
        title: 'Regra de compilação do internal/',
        body: 'Não é apenas convenção: o compilador Go proíbe que módulos externos importem qualquer pacote dentro de internal/.',
      },
      {
        title: 'Separação de responsabilidades',
        body: 'main.go orquestra a entrada, pkg/web encapsula HTTP/JSON e internal/domain concentra as entidades do negócio.',
      },
    ],
    tips: [
      'Evite criar muitas pastas prematuramente: comece simples e extraia para internal/ quando o domínio crescer.',
      'Em Go, dependências circulares entre pacotes são proibidas pelo compilador — mantenha o grafo de imports acíclico.',
    ],
    quiz: [
      {
        question: 'O que diferencia a pasta `internal/` de qualquer outra pasta em um projeto Go?',
        options: [
          'Ela é ignorada pelo `go test`',
          'O compilador Go bloqueia imports vindos de fora do módulo pai',
          'Ela só pode conter arquivos `.json`',
          'É apenas uma convenção sem efeito no compilador',
        ],
        answer: 1,
        explanation: 'O toolchain do Go aplica encapsulamento real na pasta internal/, impedindo imports externos.',
      },
    ],
  },

  '07-concorrencia': {
    concepts: [
      {
        title: 'Goroutines ultraleves',
        body: 'Prefixar qualquer chamada com `go` inicia uma goroutine gerenciada pelo runtime do Go (começa com ~2 KB de stack, muito menor que uma thread do SO).',
      },
      {
        title: 'sync.WaitGroup',
        body: 'Coordena o término de várias goroutines: wg.Add(1) antes de lançar, defer wg.Done() dentro do worker e wg.Wait() para aguardar todas.',
      },
      {
        title: 'Channels e select',
        body: '"Não comunique compartilhando memória; compartilhe memória comunicando." O bloco select aguarda múltiplos canais simultaneamente, incluindo timeouts com time.After.',
      },
    ],
    tips: [
      'Sempre passe *sync.WaitGroup (por ponteiro) para funções — copiar um WaitGroup causa deadlock ou comportamento indefinido.',
      'Chame wg.Add(1) ANTES da instrução `go worker(...)`, nunca dentro da própria goroutine.',
    ],
    quiz: [
      {
        question: 'Por que devemos passar `&wg` (`*sync.WaitGroup`) em vez de `wg` por valor para uma goroutine?',
        options: [
          'Porque WaitGroup só aceita strings',
          'Porque passar por valor cria uma cópia e o wg.Done() não decrementa o contador da main()',
          'Para deixar o programa mais lento',
          'Não faz diferença em Go',
        ],
        answer: 1,
        explanation: 'Copiar um WaitGroup faz com que Done() altere a cópia, deixando wg.Wait() bloqueado para sempre (deadlock).',
      },
      {
        question: 'O que acontece em um bloco `select` quando dois canais têm mensagens prontas ao mesmo tempo?',
        options: [
          'Sempre executa o primeiro case de cima para baixo',
          'O runtime escolhe um dos cases prontos de forma pseudoaleatória',
          'Executa ambos em sequência',
          'Dispara erro de compilação',
        ],
        answer: 1,
        explanation: 'Quando múltiplos cases estão prontos, o select escolhe um pseudoaleatoriamente para evitar starvation.',
      },
    ],
  },

  '08-erros-e-testes': {
    concepts: [
      {
        title: 'Erros são valores',
        body: 'Em Go não há try/catch para fluxo normal. Funções retornam `(resultado, error)` e o chamador decide explicitamente como tratar.',
      },
      {
        title: 'Error Wrapping (%w) e errors.Is',
        body: 'Use fmt.Errorf("contexto: %w", err) para adicionar contexto preservando o erro original, permitindo inspeção segura com errors.Is(err, ErrAlvo).',
      },
      {
        title: 'Table-Driven Tests',
        body: 'Padrão ouro da comunidade Go: um slice de casos de teste executado com t.Run(tc.nome, ...), gerando relatórios claros e fáceis de expandir.',
      },
    ],
    tips: [
      'Nunca ignore erros com `_` em código de produção sem um motivo documentado.',
      'Rode `go test -v ./...` para ver cada subteste de t.Run e `go test -race ./...` para detectar data races.',
    ],
    quiz: [
      {
        question: 'Qual verbo do `fmt.Errorf` preserva o erro original para que `errors.Is` funcione?',
        options: ['%s', '%v', '%w', '%e'],
        answer: 2,
        explanation: 'O verbo %w (wrap) encapsula o erro original na cadeia, permitindo que errors.Is e errors.As o encontrem.',
      },
      {
        question: 'Qual convenção de nome de arquivo o comando `go test` reconhece automaticamente?',
        options: ['spec_*.go', '*_test.go', '*.spec.go', 'tests/*.go'],
        answer: 1,
        explanation: 'Arquivos terminados em _test.go são compilados e executados exclusivamente pelo comando go test.',
      },
    ],
  },

  projetos: {
    concepts: [
      {
        title: 'Proteção com sync.Mutex',
        body: 'Quando duas goroutines (o clique do botão e o timer de +10/s) alteram `points` ao mesmo tempo, Lock()/Unlock() evita Data Race.',
      },
      {
        title: 'Atualização segura da UI (QueueUpdateDraw)',
        body: 'Bibliotecas TUI como rivo/tview exigem que redesenhos vindos de goroutines em background sejam enfileirados na thread principal de renderização.',
      },
      {
        title: 'Estado concorrente mínimo',
        body: 'Manter a seção crítica curta (apenas ler/incrementar `points` e liberar o lock) evita travamentos na interface.',
      },
    ],
    tips: [
      'Use `defer pointsLock.Unlock()` logo após `pointsLock.Lock()` em funções maiores para nunca esquecer de destravar em retornos antecipados.',
      'Teste seus projetos concorrentes com `go run -race .` para o detector nativo de race conditions do Go validar o código.',
    ],
    quiz: [
      {
        question: 'Qual problema o `sync.Mutex` previne no Jogo Clicker?',
        options: [
          'Falta de memória RAM',
          'Data Race (acesso simultâneo não sincronizado à variável points)',
          'Erro de CORS no terminal',
          'Vazamento de JSON',
        ],
        answer: 1,
        explanation: 'Sem sync.Mutex, o clique manual e a goroutine periódica poderiam ler e gravar `points` simultaneamente, causando corrupção de dados.',
      },
    ],
  },
};
