import React from "react"

import Navegacao from "../components/Navegacao"
import Janela from "../components/Janela"
import { useCarrinho } from "../context/CarrinhoContext"

export default function Carrinho() {

    const { carrinho, remover, alterarQuantidade, total } = useCarrinho()

    return <>
        <Navegacao />

        <Janela>

            {carrinho.length === 0 && <p>Carrinho vazio 😢</p>}

            {carrinho.length > 0 && (
                <table>
                    <thead>
                        <tr>
                            <th>Produto</th>
                            <th>Preço</th>
                            <th>Qtd</th>
                            <th>Subtotal</th>
                            <th></th>
                        </tr>
                    </thead>

                    <tbody>
                        {carrinho.map(produto => (
                            <tr key={produto.codigo}>
                                <td>{produto.modelo}</td>
                                <td>R$ {produto.preco}</td>
                                <td>
                                    <input
                                        type="number"
                                        min="1"
                                        value={produto.quantidade}
                                        onChange={(e) =>
                                            alterarQuantidade(
                                                produto.codigo,
                                                Number(e.target.value)
                                            )
                                        }
                                    />
                                </td>
                                <td>
                                    R$ {produto.preco * produto.quantidade}
                                </td>
                                <td>
                                    <button onClick={() => remover(produto.codigo)}>
                                        ❌
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <h1>Total: R$ {total.toFixed(2)}</h1>

        </Janela>

    </>
}