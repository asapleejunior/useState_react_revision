import { useState } from "react"

function App() {
  // déclarations des states
  // const [valeur_à_modifier,setter] = useState(valeur initiale)
  const [count,setCount] = useState(0)
  const [title,setTitle] = useState("Apprendre le useState")

  // fonction pour modifier le count
  const handleIncrement = ()=>{
    setCount(count + 1)
    console.log(count)
  }
  // fonction pour modifier le titre
  const handleTitle = ()=>{
    setTitle("Hello Valencio")

  }  


  return (
    <>
    {/* appels variable */}
    <h1>{title}</h1>
    <h2>Count: {count}</h2>
    {/* boutons appel fonctions */}
    <button onClick={handleIncrement}>
      Incrementer
    </button>
    <button onClick={handleTitle}>
      Modifier titre
    </button>

    </>
  )
}

export default App
