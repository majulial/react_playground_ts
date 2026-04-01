import { useState } from "react"
import Home from "../home/Home"

function Login() {

  const [insLogged, setIsLogged] = useState<boolean>(false)

  return (
    <>
      {
        insLogged ? (
          <Home
            titulo="Bem-vindo ao Componente Home"
            texto="Este é o texto do componente Home."
          />
        ) : (
          <div>
          <h1>Componente login</h1>
          <button onClick={() => setIsLogged(true)}>Entrar</button>
  
    </div>
        
     
  )
}
 </>
  )}

export default Login