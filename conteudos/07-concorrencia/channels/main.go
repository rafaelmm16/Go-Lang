package main

import (
	"fmt"
	"time"
)

func produtor(nome string, ch chan<- string, atraso time.Duration) {
	time.Sleep(atraso)
	ch <- fmt.Sprintf("Mensagem de %s (%v)", nome, atraso)
}

func main() {
	chAPI := make(chan string, 1)
	chCache := make(chan string, 1)

	go produtor("API", chAPI, 250*time.Millisecond)
	go produtor("Cache", chCache, 100*time.Millisecond)

	select {
	case msg := <-chCache:
		fmt.Println("Primeiro a responder:", msg)
	case msg := <-chAPI:
		fmt.Println("Primeiro a responder:", msg)
	case <-time.After(500 * time.Millisecond):
		fmt.Println("Timeout: nenhuma resposta a tempo")
	}
}
