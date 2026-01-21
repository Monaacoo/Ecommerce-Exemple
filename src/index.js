import React from "react"
import { createRoot } from "react-dom/client"

import Rotas from "./Rotas"

import { CarrinhoProvider } from "./context/CarrinhoContext"

const contentor = document.getElementById("root")
const origem = createRoot(contentor)

origem.render(
    <CarrinhoProvider>
        <Rotas />
    </CarrinhoProvider>
)