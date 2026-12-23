package main

import (
	"errors"
	"fmt"
)

var (
	ErrSaldoInsuficiente = errors.New("saldo insuficiente")
	ErrValorInvalido     = errors.New("valor deve ser maior que zero")
)

func Sacar(saldo, valor float64) (float64, error) {
	if valor <= 0 {
		return saldo, fmt.Errorf("operação sacar: %w", ErrValorInvalido)
	}
	if valor > saldo {
		return saldo, fmt.Errorf("saque de R$%.2f negado: %w", valor, ErrSaldoInsuficiente)
	}
	return saldo - valor, nil
}

func main() {
	novoSaldo, err := Sacar(100.0, 150.0)
	if err != nil {
		if errors.Is(err, ErrSaldoInsuficiente) {
			fmt.Println("Alerta de saldo:", err)
			return
		}
		fmt.Println("Erro inesperado:", err)
		return
	}
	fmt.Printf("Saque aprovado! Novo saldo: R$%.2f\n", novoSaldo)
}
