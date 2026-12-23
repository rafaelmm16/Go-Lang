package main

import (
	"fmt"
	"sync"
	"time"
)

func worker(id int, tempo time.Duration, wg *sync.WaitGroup) {
	defer wg.Done()
	fmt.Printf("[Worker %d] iniciando tarefa (%v)...\n", id, tempo)
	time.Sleep(tempo)
	fmt.Printf("[Worker %d] concluído!\n", id)
}

func main() {
	var wg sync.WaitGroup
	tempos := []time.Duration{
		300 * time.Millisecond,
		150 * time.Millisecond,
		220 * time.Millisecond,
	}

	inicio := time.Now()
	for i, t := range tempos {
		wg.Add(1)
		go worker(i+1, t, &wg)
	}

	wg.Wait()
	fmt.Printf("Todos os workers finalizaram em %v\n", time.Since(inicio).Round(time.Millisecond))
}
