package testes

import "errors"

var ErrDivisaoPorZero = errors.New("divisão por zero")

func Dividir(a, b float64) (float64, error) {
	if b == 0 {
		return 0, ErrDivisaoPorZero
	}
	return a / b, nil
}
