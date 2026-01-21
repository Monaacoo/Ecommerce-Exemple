import { createContext, useContext, useState, useEffect } from "react"

const CarrinhoContext = createContext()

export function CarrinhoProvider({ children }) {

    const [carrinho, setCarrinho] = useState(() => {
        const salvo = localStorage.getItem("carrinho")
        return salvo ? JSON.parse(salvo) : []
    })

    useEffect(() => {
        localStorage.setItem("carrinho", JSON.stringify(carrinho))
    }, [carrinho])

    function adicionar(produto) {
        setCarrinho((prev) => {
            const existente = prev.find(p => p.codigo === produto.codigo)

            if (existente) {
                return prev.map(p =>
                    p.codigo === produto.codigo
                        ? { ...p, quantidade: p.quantidade + 1 }
                        : p
                )
            }

            return [...prev, { ...produto, quantidade: 1 }]
        })
    }

    function remover(codigo) {
        setCarrinho(prev => prev.filter(p => p.codigo !== codigo))
    }

    function alterarQuantidade(codigo, qtd) {
        if (qtd <= 0) {
            remover(codigo)
            return
        }

        setCarrinho(prev =>
            prev.map(p =>
                p.codigo === codigo ? { ...p, quantidade: qtd } : p
            )
        )
    }

    const total = carrinho.reduce(
        (soma, p) => soma + p.preco * p.quantidade,
        0
    )

    return (
        <CarrinhoContext.Provider value={{
            carrinho,
            adicionar,
            remover,
            alterarQuantidade,
            total
        }}>
            {children}
        </CarrinhoContext.Provider>
    )
}

export function useCarrinho() {
    return useContext(CarrinhoContext)
}
