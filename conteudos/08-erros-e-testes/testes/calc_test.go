package testes

import (
	"errors"
	"testing"
)

func TestDividir(t *testing.T) {
	casos := []struct {
		nome     string
		a, b     float64
		esperado float64
		querErro bool
	}{
		{"divisão exata", 10, 2, 5, false},
		{"número decimal", 7.5, 3, 2.5, false},
		{"divisão negativa", -12, 4, -3, false},
		{"divisão por zero", 10, 0, 0, true},
	}

	for _, tc := range casos {
		t.Run(tc.nome, func(t *testing.T) {
			got, err := Dividir(tc.a, tc.b)
			if tc.querErro {
				if !errors.Is(err, ErrDivisaoPorZero) {
					t.Fatalf("esperava ErrDivisaoPorZero, recebeu: %v", err)
				}
				return
			}
			if err != nil {
				t.Fatalf("erro inesperado: %v", err)
			}
			if got != tc.esperado {
				t.Errorf("Dividir(%v, %v) = %v; esperado %v", tc.a, tc.b, got, tc.esperado)
			}
		})
	}
}
