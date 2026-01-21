import React from "react"
import styled from "styled-components"

const Modelo = styled.div`
    overflow: hidden;
`

const ModeloTitulo = styled.div`
    font-size: 42pt;
    font-style: italic;
    font-weight: bold;
    padding: 32px 0;
    text-align: center;
`

const ModeloLinks = styled.div`
    display: flex;
    gap: 16px;
    justify-content: center;
`

export default function Navegacao() {

    return <Modelo>

        <ModeloTitulo> monoloja </ModeloTitulo>

        <ModeloLinks>

            <a href="/"> Início </a>
            <a href="/promocao"> Promoção </a>
            <a href="/carrinho"> Carrinho </a>
            
        </ModeloLinks>

    </Modelo>
}