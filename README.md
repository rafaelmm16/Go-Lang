# Go-Lang Interativo

Repositório de estudos e prática da linguagem **Go (Golang)**, organizado de forma progressiva — desde os fundamentos da linguagem até concorrência, tratamento de erros, testes automatizados, arquitetura modular, um projeto prático de terminal (TUI) e um **site interativo em React** publicado no GitHub Pages.

[![Abrir Site Interativo](https://img.shields.io/badge/Site%20Interativo-GitHub%20Pages-2e900d?style=for-the-badge)](https://rafaelmm16.github.io/Go-Lang/)

![Preview do site Go-Lang Interativo](docs/site-preview.png)

## Pré-requisitos

- [Go](https://go.dev/dl/) `1.21` ou superior instalado e configurado no `PATH`
- [Node.js](https://nodejs.org/) `20+` (opcional, apenas para rodar o site interativo localmente)

Para verificar a instalação do Go:

```bash
go version
```

## Estrutura do repositório

```text
Go-Lang/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── docs/
│   └── site-preview.png
├── conteudos/
│   ├── 01-introducao/
│   │   ├── basico/main.go
│   │   ├── variaveis/variaveis.go
│   │   ├── condicoes/condicoes.go
│   │   ├── repeticao/repeticao.go
│   │   ├── funcoes/funcoes.go
│   │   └── calculadora/calculadora.go
│   ├── 02-structs-e-ponteiros/
│   │   ├── struct/struct.go
│   │   └── ponteiro/ponteiro.go
│   ├── 03-oop-go/
│   │   ├── metodo/metodo.go
│   │   └── interfaces/interfaces.go
│   ├── 04-get-e-api/
│   │   └── api.go
│   ├── 05-json/
│   │   └── json.go
│   ├── 06-organizacao/
│   │   ├── go.mod
│   │   ├── main.go
│   │   ├── internal/domain/users.go
│   │   └── pkg/web/users.go
│   ├── 07-concorrencia/
│   │   ├── goroutines/main.go
│   │   └── channels/main.go
│   ├── 08-erros-e-testes/
│   │   ├── erros/main.go
│   │   └── testes/
│   │       ├── go.mod
│   │       ├── calc.go
│   │       └── calc_test.go
│   └── projetos/
│       └── jogo-clicker/
│           ├── go.mod
│           ├── go.sum
│           └── clicker.go
├── site/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   └── favicon.svg
│   └── src/
├── .gitignore
└── README.md
```

## Módulos e conteúdos (`conteudos/`)

### 1. Introdução (`conteudos/01-introducao/`)

Fundamentos básicos da sintaxe em Go (cada exemplo em seu próprio pacote `main`):

| Arquivo | Descrição |
| --- | --- |
| [`basico/main.go`](conteudos/01-introducao/basico/main.go) | Laço `for` com condição de parada (`break`) e chamada de função (`DizBomdia`) |
| [`variaveis/variaveis.go`](conteudos/01-introducao/variaveis/variaveis.go) | Declaração de variáveis (`var`, `:=`), constantes (`const`) e formatação com `fmt.Printf` |
| [`condicoes/condicoes.go`](conteudos/01-introducao/condicoes/condicoes.go) | Estruturas condicionais `if`, `else if` e `else` |
| [`repeticao/repeticao.go`](conteudos/01-introducao/repeticao/repeticao.go) | Laços `for` tradicionais, `for range` e uso de slices |
| [`funcoes/funcoes.go`](conteudos/01-introducao/funcoes/funcoes.go) | Funções com parâmetros, múltiplos retornos e escopo de variáveis |
| [`calculadora/calculadora.go`](conteudos/01-introducao/calculadora/calculadora.go) | Calculadora interativa via terminal usando `fmt.Scanln` e `switch` |

### 2. Structs e Ponteiros (`conteudos/02-structs-e-ponteiros/`)

| Arquivo | Descrição |
| --- | --- |
| [`struct/struct.go`](conteudos/02-structs-e-ponteiros/struct/struct.go) | Definição da struct `Pessoa`, função construtora `NewUser` e slices de structs |
| [`ponteiro/ponteiro.go`](conteudos/02-structs-e-ponteiros/ponteiro/ponteiro.go) | Passagem de ponteiros (`*int` e `&`) para alterar valores em memória na função `HappyBirth` |

### 3. Orientação a Objetos em Go (`conteudos/03-oop-go/`)

| Arquivo | Descrição |
| --- | --- |
| [`metodo/metodo.go`](conteudos/03-oop-go/metodo/metodo.go) | Métodos com ponteiro receptor (`*Site`) para modificar campos de uma struct |
| [`interfaces/interfaces.go`](conteudos/03-oop-go/interfaces/interfaces.go) | Definição e implementação implícita da interface `Humano` com as structs `Pessoa` e `Robo` |

### 4. Requisições HTTP e APIs (`conteudos/04-get-e-api/`)

| Arquivo | Descrição |
| --- | --- |
| [`api.go`](conteudos/04-get-e-api/api.go) | Requisição `HTTP GET` usando `net/http`, `defer resp.Body.Close()` e leitura com `io.ReadAll` |

### 5. Manipulação de JSON (`conteudos/05-json/`)

| Arquivo | Descrição |
| --- | --- |
| [`json.go`](conteudos/05-json/json.go) | Consumo de API REST e desserialização de JSON para structs Go usando `encoding/json` (`json.Unmarshal`) e struct tags |

### 6. Organização de Projetos (`conteudos/06-organizacao/`)

Exemplo de aplicação modularizada seguindo convenções de diretórios Go (`internal/` e `pkg/`):

- [`go.mod`](conteudos/06-organizacao/go.mod): definição do módulo `Consumer`
- [`main.go`](conteudos/06-organizacao/main.go): ponto de entrada que consome o pacote `web` e lista os usuários
- [`internal/domain/users.go`](conteudos/06-organizacao/internal/domain/users.go): definição da struct de domínio `Users` (protegida pelo compilador em `internal/`)
- [`pkg/web/users.go`](conteudos/06-organizacao/pkg/web/users.go): função `GetUsers()` responsável pela requisição HTTP e conversão JSON

### 7. Concorrência (`conteudos/07-concorrencia/`)

| Arquivo | Descrição |
| --- | --- |
| [`goroutines/main.go`](conteudos/07-concorrencia/goroutines/main.go) | Execução concorrente de workers com goroutines e sincronização via `sync.WaitGroup` |
| [`channels/main.go`](conteudos/07-concorrencia/channels/main.go) | Comunicação com channels, bloco `select` e controle de timeout com `time.After` |

### 8. Tratamento de Erros e Testes (`conteudos/08-erros-e-testes/`)

| Arquivo | Descrição |
| --- | --- |
| [`erros/main.go`](conteudos/08-erros-e-testes/erros/main.go) | Erros sentinela (`errors.New`), wrapping com `fmt.Errorf("%w")` e verificação via `errors.Is` |
| [`testes/calc.go`](conteudos/08-erros-e-testes/testes/calc.go) e [`calc_test.go`](conteudos/08-erros-e-testes/testes/calc_test.go) | Testes automatizados no padrão Table-Driven Tests com `testing.T` e `t.Run` |

### Projeto: Jogo Clicker (`conteudos/projetos/jogo-clicker/`)

Aplicação interativa de terminal (TUI) construída com a biblioteca [`github.com/rivo/tview`](https://github.com/rivo/tview):

- [`clicker.go`](conteudos/projetos/jogo-clicker/clicker.go): interface com botão de clique, contador de pontos, goroutine de atualização periódica e sincronização com `sync.Mutex`
- [`go.mod`](conteudos/projetos/jogo-clicker/go.mod) e [`go.sum`](conteudos/projetos/jogo-clicker/go.sum): gerenciamento de dependências do módulo `clicker`

## Como executar

### Arquivos de estudo (`01-introducao` a `08-erros-e-testes`)

```bash
go run ./conteudos/01-introducao/variaveis/variaveis.go
go run ./conteudos/01-introducao/calculadora/calculadora.go
go run ./conteudos/02-structs-e-ponteiros/ponteiro/ponteiro.go
go run ./conteudos/05-json/json.go
go run ./conteudos/07-concorrencia/goroutines/main.go
go run ./conteudos/07-concorrencia/channels/main.go
go run ./conteudos/08-erros-e-testes/erros/main.go
```

### Testes automatizados (`08-erros-e-testes/testes`)

```bash
cd conteudos/08-erros-e-testes/testes
go test -v ./...
```

### Módulo `06-organizacao`

```bash
cd conteudos/06-organizacao
go run .
```

### Projeto `jogo-clicker`

```bash
cd conteudos/projetos/jogo-clicker
go mod download
go run .
```

## Site Interativo (React + GitHub Pages)

Este repositório conta com um site interativo em React (`site/`) com **dashboard Bento de 3 colunas**, barra lateral fixa de atalhos, controle de progresso salvo localmente e um laboratório prático para cada um dos **9 módulos** (`24 arquivos .go`), incluindo:

- Simuladores interativos de código, memória de ponteiros, interfaces, HTTP GET, JSON, goroutines/channels, Table-Driven Tests e o Jogo Clicker TUI
- Seção de **Conceitos-Chave**, **Boas práticas & armadilhas em Go** e **Quiz Rápido de Fixação** em todos os módulos
- **GitHub Pages:** `https://rafaelmm16.github.io/Go-Lang/`
- **Deploy automático:** configurado em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) a cada push na branch `main`

Para rodar o site localmente:

```bash
cd site
npm install
npm run dev
```
