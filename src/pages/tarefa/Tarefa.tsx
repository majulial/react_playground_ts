import { useEffect, useState } from "react";

function Tarefa() {

  const [tarefa, setTarefa] = useState<string>('');
  const [completed, setCompleted] = useState<boolean>(false);

  useEffect(() => {
    if (completed){
      setTarefa('Tarefa concluída!')
    }
  }, [completed])

  return (
    <div>
      <h1>Componente Tarefa</h1>
      <h2>{tarefa}</h2>
      <p>conclua a tarefa</p>
      <button onClick={()=> setCompleted(true)}>concluir tarefa</button>
      </div>
  )
}
export default Tarefa