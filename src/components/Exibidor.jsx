import React from "react"
import styled from "styled-components"

import { useCarrinho } from "../context/CarrinhoContext"

const Modelo = styled.div`
    background: #fff;
    display: flex;
    margin: 32px 0;
    overflow: hidden;
`

const ModeloImagens = styled.div`
    display: flex;
    overflow-x: scroll;
    max-width: 560px;
`

const ModeloDados = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 16px;
`

export default function Exibidor(props) {

    const { adicionar } = useCarrinho()

    return props.produto ?
        <Modelo>

            <ModeloImagens>
                <img src={ props.produto.imagens[0] } alt="foto 1 produto" height={450}/>
                <img src={ props.produto.imagens[1] } alt="foto 2 produto" height={450}/>
                <img src={ props.produto.imagens[2] } alt="foto 3 produto" height={450}/>
            </ModeloImagens>

            <ModeloDados>
                <div> { props.produto.marca } </div>
                <div> { props.produto.modelo } </div>
                <div> R$ { props.produto.preco },00 </div>
                <div> { props.produto.descricao } </div>
                <button onClick={() => adicionar(props.produto)}> Adicionar ao Carrinho </button>
            </ModeloDados>

        </Modelo>
    :
        <Modelo>
            <ModeloDados> Produto não encontrado no estoque! </ModeloDados>
        </Modelo>
}