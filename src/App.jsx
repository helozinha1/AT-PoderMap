
import './App.css'

function App() {
const cores = ["Azul", "Amarelo", "Verde", "Roxo"];

  return (
    <>
      <h2>Titulo</h2>
      <ul>
        {cores.map((cor, index) => (
          <li key={index}>{cor}</li>
        ))}
      </ul>
    </>
  )
}

export default App
