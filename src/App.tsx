import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'
import Login from './pages/login/Login'
import Tarefa from './pages/tarefa/Tarefa'

function App() {

  return (
    <>
    <Contador></Contador>
    <Tarefa></Tarefa>
    <Login></Login>
       {/* <Home 
          titulo="Bem-vindo ao Componente Home"
          texto="Este é o texto do componente Home."
        />
        <Home 
          titulo="Bem-vindo ao Componente Home 2"
          texto="Este é o texto do componente Home 2."
        />*/}
    </>
  )
}

export default App
