import React from "react"

import Navegacao from "../components/Navegacao"
import Exibidor from "../components/Exibidor"

import Exemplos from "../datas/Exemplos"

export default function Promocao() {

    return <>

        <Navegacao />

        {
            Exemplos
                .filter(produto => produto.promocao)
                .map((produto) =>
                    
                    <Exibidor key={produto.codigo} produto={produto} />
                )
        }

    </>
}