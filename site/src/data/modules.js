export const MODULES = [
  {
    id: '01-introducao',
    path: '/01-introducao',
    folder: 'conteudos/01-introducao/',
    shortTitle: 'Introdução',
    title: '01. Introdução ao Go',
    description:
      'Fundamentos da sintaxe em Go: variáveis, constantes, condicionais, laços de repetição, funções com múltiplos retornos e uma calculadora interativa.',
    tags: ['var / :=', 'if / else', 'for / range', 'switch', 'funções'],
    filesCount: 6,
    accent: '#00add8',
  },
  {
    id: '02-structs-e-ponteiros',
    path: '/02-structs-e-ponteiros',
    folder: 'conteudos/02-structs-e-ponteiros/',
    shortTitle: 'Structs',
    title: '02. Structs e Ponteiros',
    description:
      'Modelagem de dados com structs, funções construtoras (NewUser), slices de structs e manipulação direta de memória com ponteiros (*int e &).',
    tags: ['struct', 'NewUser', '[]Pessoa', '*int / &', 'memória'],
    filesCount: 2,
    accent: '#38bdf8',
  },
  {
    id: '03-oop-go',
    path: '/03-oop-go',
    folder: 'conteudos/03-oop-go/',
    shortTitle: 'OOP',
    title: '03. Orientação a Objetos em Go',
    description:
      'Métodos com ponteiro receptor (*Site) e polimorfismo implícito usando interfaces (Humano, Pessoa e Robo).',
    tags: ['métodos', '*Site', 'interface', 'polimorfismo'],
    filesCount: 2,
    accent: '#8b5cf6',
  },
  {
    id: '04-get-e-api',
    path: '/04-get-e-api',
    folder: 'conteudos/04-get-e-api/',
    shortTitle: 'HTTP & API',
    title: '04. Requisições HTTP e APIs',
    description:
      'Consumo de APIs REST com net/http (http.Get), fechamento seguro com defer resp.Body.Close() e leitura do corpo com io.ReadAll.',
    tags: ['net/http', 'http.Get', 'defer', 'io.ReadAll'],
    filesCount: 1,
    accent: '#10b981',
  },
  {
    id: '05-json',
    path: '/05-json',
    folder: 'conteudos/05-json/',
    shortTitle: 'JSON',
    title: '05. Manipulação de JSON',
    description:
      'Desserialização de payloads JSON para structs Go usando encoding/json (json.Unmarshal) e struct tags.',
    tags: ['encoding/json', 'Unmarshal', 'struct tags', 'time.Time'],
    filesCount: 1,
    accent: '#f59e0b',
  },
  {
    id: '06-organizacao',
    path: '/06-organizacao',
    folder: 'conteudos/06-organizacao/',
    shortTitle: 'Organização',
    title: '06. Organização de Projetos Go',
    description:
      'Estruturação modular seguindo convenções da comunidade Go: go.mod, internal/domain para regras internas e pkg/web para pacotes reutilizáveis.',
    tags: ['go.mod', 'internal/', 'pkg/', 'arquitetura'],
    filesCount: 4,
    accent: '#ec4899',
  },
  {
    id: '07-concorrencia',
    path: '/07-concorrencia',
    folder: 'conteudos/07-concorrencia/',
    shortTitle: 'Concorrência',
    title: '07. Goroutines, WaitGroup & Channels',
    description:
      'Execução concorrente idiomática em Go com goroutines leves, sincronização via sync.WaitGroup e comunicação segura entre canais com select e timeout.',
    tags: ['go func', 'sync.WaitGroup', 'chan', 'select'],
    filesCount: 2,
    accent: '#57a717',
  },
  {
    id: '08-erros-e-testes',
    path: '/08-erros-e-testes',
    folder: 'conteudos/08-erros-e-testes/',
    shortTitle: 'Erros & Testes',
    title: '08. Tratamento de Erros e Testes',
    description:
      'Erros explícitos como valores (errors.New, %w, errors.Is) e testes automatizados com o padrão Table-Driven Tests usando o pacote nativo testing.',
    tags: ['error', 'errors.Is', '%w', 'testing.T', 't.Run'],
    filesCount: 3,
    accent: '#2e900d',
  },
  {
    id: 'projetos',
    path: '/projetos',
    folder: 'conteudos/projetos/jogo-clicker/',
    shortTitle: 'Clicker TUI',
    title: 'Projeto: Jogo Clicker (TUI)',
    description:
      'Aplicação interativa de terminal construída com tview, goroutines para pontos automáticos e sincronização concorrente com sync.Mutex.',
    tags: ['tview', 'goroutine', 'sync.Mutex', 'concorrência'],
    filesCount: 3,
    accent: '#f43f5e',
  },
];

export const GO_SOURCES = {
  basico: `package main

import "fmt"

// DizBomdia é uma função que imprime uma mensagem
func DizBomdia() {
\tfmt.Println("Bom dia")
}

func main() {
\tindice := 0
\tfor true {
\t\tfmt.Println("Indice atual:", indice)
\t\tindice = indice + 1
\t\tif indice > 10 {
\t\t\tfmt.Println("Loop passou de 10")

\t\t\t// Quando o loop passar de 10, diz Bom dia
\t\t\tDizBomdia()

\t\t\t// sai do loop
\t\t\tbreak
\t\t}
\t}
}`,

  variaveis: `package main

import "fmt"

//tipo de declaração de string
var name3 string

const idade int = 25

func main() {
\t//tipo de declaração de string
\tconst name string = "rafael"

\t//tipo de declaração de string
\tname2 := "teste"

\t//prints
\tfmt.Println("ola", name, idade)
\tfmt.Println("ola", name2)
\tfmt.Println("ola", name3)
\t//T siginifica o tipo do dado
\tfmt.Printf("%T %s", name2, name2)
}`,

  condicoes: `package main

import "fmt"

func main() {
\tfmt.Println("hi")

\tname := "rafaell"

\tif name == "rafael" {
\t\tfmt.Println("É vdd", name)
\t} else if name == "rafaell" {
\t\tfmt.Println("É vdd 2", name)
\t} else {
\t\tfmt.Println("É falso")
\t}
}`,

  repeticao: `package main

import "fmt"

func main() {
\tfmt.Println("hi")

\t//definição de variaveis
\tvar nomes = []string{"Carlos", "Maria", "Clara"}
\tvar idade = []int{14, 22, 36}

\t//laço for
\tfor i := 0; i < 10; i++ {
\t\tfmt.Println("Número: ", i)
\t}

\tfor i, v := range nomes {
\t\tfmt.Printf("Ola %s, posição: %d e idade %d \\n", v, i, idade[i])
\t}
}`,

  funcoes: `package main

import "fmt"

//recebe string e retorna valor e uma string
func NewUser(name string) (string, int) {
\tfmt.Println("Recebi: ", name)
\tname = "Valor dentro da func"
\tfmt.Println(name)
\treturn "Rafael", 25
}

func main() {
\tfmt.Println("hi")

\tname := "rafael"
\tpessoa, idade := NewUser(name)
\tfmt.Println(name)
\tfmt.Printf("Pessoa %s\\n", pessoa)
\tfmt.Printf("Idade %d\\n", idade)
}`,

  calculadora: `package main

import (
\t"fmt"
\t"os"
)

func main() {
\tvar num1, num2 float64
\tvar operator string

\tfmt.Println("Calculadora em Go")
\tfmt.Println("==================")

\tfmt.Print("Digite o primeiro número: ")
\tfmt.Scanln(&num1)

\tfmt.Print("Digite o segundo número: ")
\tfmt.Scanln(&num2)

\tfmt.Print("Digite o operador (+, -, *, /): ")
\tfmt.Scanln(&operator)

\tresult := 0.0
\tswitch operator {
\tcase "+":
\t\tresult = num1 + num2
\tcase "-":
\t\tresult = num1 - num2
\tcase "*":
\t\tresult = num1 * num2
\tcase "/":
\t\tif num2 != 0 {
\t\t\tresult = num1 / num2
\t\t} else {
\t\t\tfmt.Println("Erro: Divisão por zero!")
\t\t\tos.Exit(0)
\t\t}
\tdefault:
\t\tfmt.Println("Operador inválido!")
\t\tos.Exit(0)
\t}

\tfmt.Printf("Resultado: %f\\n", result)
}`,

  struct: `package main

import "fmt"

type Pessoa struct {
\tNome  string
\tIdade int
}

func NewUser(name string) Pessoa {
\tp := Pessoa{
\t\tNome:  name,
\t\tIdade: 13,
\t}
\treturn p
}

func main() {
\tvar pessoas = []Pessoa{
\t\t{"Pedro", 30},
\t\t{"Lipe", 33},
\t\t{"Blue", 36},
\t}

\tfor _, v := range pessoas {
\t\tfmt.Printf("Pessoa: %s\\t\\tIdade: %d\\n", v.Nome, v.Idade)
\t}

\tname := "rafael"
\tpessoa := NewUser(name)
\tpessoa2 := NewUser("Jõao")
\tpessoa3 := NewUser("Maria")

\tfmt.Println(name)
\tfmt.Printf("Pessoa: %s\\t\\tIdade: %d\\n", pessoa.Nome, pessoa.Idade)
\tfmt.Printf("Pessoa: %s\\t\\tIdade: %d\\n", pessoa2.Nome, pessoa2.Idade)
\tfmt.Printf("Pessoa: %s\\t\\tIdade: %d\\n", pessoa3.Nome, pessoa3.Idade)
}`,

  ponteiro: `package main

import "fmt"

type Pessoa struct {
\tNome  string
\tIdade int
}

// recebe um ponteiro de inteiro e atualiza na memória
func HappyBirth(i *int) {
\t*i += 1
\tfmt.Println("Recebi e atualizei ", *i)
}

func main() {
\tvar pessoas = []Pessoa{
\t\t{"Pedro", 30},
\t\t{"Lipe", 33},
\t\t{"Blue", 36},
\t}

\ta := pessoas[0].Nome
\ti := pessoas[0].Idade

\tHappyBirth(&i)

\tfmt.Println("Valor resgatado:", a, i)
}`,

  metodo: `package main

import "fmt"

// estrutura
type Site struct {
\tCriador string
\tURL     string
}

// metodo com ponteiro receptor
func (s *Site) DefineCriador(name string) {
\ts.Criador = name
\tfmt.Println("Dado salvo")
}

func (s *Site) DefineUrl(URL string) {
\ts.URL = URL
\tfmt.Println("Dado salvo")
}

func main() {
\tsite := Site{}

\tsite.DefineCriador("Rafael")
\tsite.DefineUrl("https://github.com/rafaelmm16/Go-lang")
\tfmt.Printf("Site: %s\\nCriador: %s\\n", site.URL, site.Criador)

\tsite.DefineCriador("Rafael2")
\tsite.DefineUrl("https://github.com/rafaelmm16/Go-lang")
\tfmt.Printf("Site: %s\\nCriador: %s\\n", site.URL, site.Criador)
}`,

  interfaces: `package main

import "fmt"

type Humano interface {
\tFala(texto string)
\tSente(sentimento string)
}

type Robo struct {
\tNome           string
\tDataFabricacao string
}

func (r *Robo) Fala(texto string) {
\tfmt.Println(texto)
}

type Pessoa struct {
\tNome  string
\tidade int
}

func (p *Pessoa) Fala(texto string) {
\tfmt.Println(texto)
}

func (p *Pessoa) Sente(sentimento string) {
\tfmt.Println("estou sentindo", sentimento)
}

func CadastroCPF(h Humano) {
\tfmt.Println("CPF cadastrado")
}

func main() {
\tp := &Pessoa{}
\tr := &Robo{}

\tp.Fala("HI")
\tr.Fala("01")

\tCadastroCPF(p)
\t//CadastroCPF(r) // Erro de compilação: *Robo não implementa Sente
}`,

  api: `package main

import (
\t"fmt"
\t"io"
\t"net/http"
)

func main() {
\tresp, err := http.Get("https://651ded2844e393af2d5a6c82.mockapi.io/api/v1/users")
\tif err != nil {
\t\tfmt.Println("Aconteceu um erro:", err)
\t}
\tdefer resp.Body.Close()
\tbody, err := io.ReadAll(resp.Body)

\tfmt.Println(string(body))
}`,

  json: `package main

import (
\t"encoding/json"
\t"fmt"
\t"io"
\t"net/http"
\t"time"
)

type Users []struct {
\tCreatedAt time.Time \`json:"createdAt"\`
\tName      string    \`json:"name"\`
\tAvatar    string    \`json:"avatar"\`
\tAge       string    \`json:"Age"\`
\tID        string    \`json:"id"\`
}

func main() {
\tfmt.Println("Request")

\tresp, err := http.Get("https://646a8f077d3c1cae4ce2a7fc.mockapi.io/api/v1/users")
\tif err != nil {
\t\tfmt.Println("Aconteceu algum erro:", err)
\t}
\tdefer resp.Body.Close()

\tbody, err := io.ReadAll(resp.Body)
\tfmt.Printf("Body: %s\\n", body)

\tvar users Users
\terr = json.Unmarshal(body, &users)
\tif err != nil {
\t\tfmt.Println("Deu erro ao converter")
\t}
\tfmt.Println(users[0].Name)
\tfmt.Println(users[1].Name)
\tfmt.Println(users[2].Name)
}`,

  orgGoMod: `module Consumer

go 1.21.1`,

  orgMain: `package main

import (
\t"Consumer/pkg/web"
\t"fmt"
)

func main() {
\tfmt.Println("Request")

\tusers, err := web.GetUsers()
\tif err != nil {
\t\tfmt.Println("Deu erro:", err)
\t}

\tfor i, v := range users {
\t\tfmt.Printf("[%d] User: %s\\n", i, v.Name)
\t}
}`,

  orgDomain: `package domain

import "time"

type Users []struct {
\tCreatedAt time.Time \`json:"createdAt"\`
\tName      string    \`json:"name"\`
\tAvatar    string    \`json:"avatar"\`
\tAge       string    \`json:"Age"\`
\tID        string    \`json:"id"\`
}`,

  orgWeb: `package web

import (
\t"Consumer/internal/domain"
\t"encoding/json"
\t"io"
\t"net/http"
)

func GetUsers() (domain.Users, error) {
\tresp, err := http.Get("https://646a8f077d3c1cae4ce2a7fc.mockapi.io/api/v1/users")
\tif err != nil {
\t\treturn nil, err
\t}
\tdefer resp.Body.Close()

\tbody, err := io.ReadAll(resp.Body)
\tif err != nil {
\t\treturn nil, err
\t}

\tvar users domain.Users
\terr = json.Unmarshal(body, &users)
\tif err != nil {
\t\treturn nil, err
\t}

\treturn users, nil
}`,

  clicker: `package main

import (
\t"fmt"
\t"strconv"
\t"sync"
\t"time"

\t"github.com/rivo/tview"
)

var pointsLock sync.Mutex

func main() {
\tapp := tview.NewApplication()
\tvar points int

\tpointsTextView := tview.NewTextView().
\t\tSetText("Pontos: 0").
\t\tSetTextAlign(tview.AlignCenter).
\t\tSetDynamicColors(true)

\tupdatePoints := func() {
\t\tpointsLock.Lock()
\t\tpointsTextView.SetText("Pontos: " + strconv.Itoa(points))
\t\tpointsLock.Unlock()
\t}

\tclickButton := tview.NewButton("Clique para ganhar pontos").
\t\tSetSelectedFunc(func() {
\t\t\tpointsLock.Lock()
\t\t\tpoints++
\t\t\tpointsLock.Unlock()
\t\t\tupdatePoints()
\t\t})

\t// goroutine para ganhar pontos automaticamente
\tgo func() {
\t\tfor {
\t\t\ttime.Sleep(1 * time.Second)
\t\t\tincreasePoints(&points, 10, &pointsLock)
\t\t\tapp.QueueUpdateDraw(func() {
\t\t\t\tupdatePoints()
\t\t\t})
\t\t}
\t}()

\tflex := tview.NewFlex().
\t\tAddItem(pointsTextView, 0, 1, false).
\t\tAddItem(clickButton, 0, 1, true)

\tif err := app.SetRoot(flex, true).Run(); err != nil {
\t\tfmt.Println(err)
\t}
}

func increasePoints(points *int, amount int, pointsLock *sync.Mutex) {
\tpointsLock.Lock()
\t*points += amount
\tpointsLock.Unlock()
}`,

  goroutines: `package main

import (
\t"fmt"
\t"sync"
\t"time"
)

func worker(id int, tempo time.Duration, wg *sync.WaitGroup) {
\tdefer wg.Done()
\tfmt.Printf("[Worker %d] iniciando tarefa (%v)...\\n", id, tempo)
\ttime.Sleep(tempo)
\tfmt.Printf("[Worker %d] concluído!\\n", id)
}

func main() {
\tvar wg sync.WaitGroup
\ttempos := []time.Duration{
\t\t300 * time.Millisecond,
\t\t150 * time.Millisecond,
\t\t220 * time.Millisecond,
\t}

\tinicio := time.Now()
\tfor i, t := range tempos {
\t\twg.Add(1)
\t\tgo worker(i+1, t, &wg)
\t}

\twg.Wait()
\tfmt.Printf("Todos os workers finalizaram em %v\\n", time.Since(inicio).Round(time.Millisecond))
}`,

  channels: `package main

import (
\t"fmt"
\t"time"
)

func produtor(nome string, ch chan<- string, atraso time.Duration) {
\ttime.Sleep(atraso)
\tch <- fmt.Sprintf("Mensagem de %s (%v)", nome, atraso)
}

func main() {
\tchAPI := make(chan string, 1)
\tchCache := make(chan string, 1)

\tgo produtor("API", chAPI, 250*time.Millisecond)
\tgo produtor("Cache", chCache, 100*time.Millisecond)

\tselect {
\tcase msg := <-chCache:
\t\tfmt.Println("Primeiro a responder:", msg)
\tcase msg := <-chAPI:
\t\tfmt.Println("Primeiro a responder:", msg)
\tcase <-time.After(500 * time.Millisecond):
\t\tfmt.Println("Timeout: nenhuma resposta a tempo")
\t}
}`,

  erros: `package main

import (
\t"errors"
\t"fmt"
)

var (
\tErrSaldoInsuficiente = errors.New("saldo insuficiente")
\tErrValorInvalido     = errors.New("valor deve ser maior que zero")
)

func Sacar(saldo, valor float64) (float64, error) {
\tif valor <= 0 {
\t\treturn saldo, fmt.Errorf("operação sacar: %w", ErrValorInvalido)
\t}
\tif valor > saldo {
\t\treturn saldo, fmt.Errorf("saque de R$%.2f negado: %w", valor, ErrSaldoInsuficiente)
\t}
\treturn saldo - valor, nil
}

func main() {
\tnovoSaldo, err := Sacar(100.0, 150.0)
\tif err != nil {
\t\tif errors.Is(err, ErrSaldoInsuficiente) {
\t\t\tfmt.Println("Alerta de saldo:", err)
\t\t\treturn
\t\t}
\t\tfmt.Println("Erro inesperado:", err)
\t\treturn
\t}
\tfmt.Printf("Saque aprovado! Novo saldo: R$%.2f\\n", novoSaldo)
}`,

  testesCalc: `package testes

import "errors"

var ErrDivisaoPorZero = errors.New("divisão por zero")

func Dividir(a, b float64) (float64, error) {
\tif b == 0 {
\t\treturn 0, ErrDivisaoPorZero
\t}
\treturn a / b, nil
}`,

  testesSuite: `package testes

import (
\t"errors"
\t"testing"
)

func TestDividir(t *testing.T) {
\tcasos := []struct {
\t\tnome     string
\t\ta, b     float64
\t\tesperado float64
\t\tquerErro bool
\t}{
\t\t{"divisão exata", 10, 2, 5, false},
\t\t{"número decimal", 7.5, 3, 2.5, false},
\t\t{"divisão negativa", -12, 4, -3, false},
\t\t{"divisão por zero", 10, 0, 0, true},
\t}

\tfor _, tc := range casos {
\t\tt.Run(tc.nome, func(t *testing.T) {
\t\t\tgot, err := Dividir(tc.a, tc.b)
\t\t\tif tc.querErro {
\t\t\t\tif !errors.Is(err, ErrDivisaoPorZero) {
\t\t\t\t\tt.Fatalf("esperava ErrDivisaoPorZero, recebeu: %v", err)
\t\t\t\t}
\t\t\t\treturn
\t\t\t}
\t\t\tif err != nil {
\t\t\t\tt.Fatalf("erro inesperado: %v", err)
\t\t\t}
\t\t\tif got != tc.esperado {
\t\t\t\tt.Errorf("Dividir(%v, %v) = %v; esperado %v", tc.a, tc.b, got, tc.esperado)
\t\t\t}
\t\t})
\t}
}`,
};
