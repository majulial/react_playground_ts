import { useState } from "react"

function Contador() {
  const [valor, setValor] = useState<number>(0)

  function incrementar() {
    setValor(valor + 1)
  }

  function decrementar() {
    setValor(valor - 1)
  }

  return (
    <div>
      <h1>Contador</h1>
      <h2>Valor: {valor}</h2>
      <button onClick={incrementar}>Incrementar +</button>

      <button onClick={decrementar}>Decrementar -</button>
    </div>
  )
}

export default Contador