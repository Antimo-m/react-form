import 'bootstrap/dist/css/bootstrap.min.css';
import  React, { useState } from "react";

function App() {
  
   const [lista, setLista] = useState ([]) //stato lista

  
  const [input, setInput] = useState("")   //stato input

  const inputChangeHandle = (event) => { //creazione funzione per gestire l'input
    setInput(event.target.value)
  }


  const handleItem = () => {
  setLista({...lista, input});//aggiungiamo l'elemento in lista
  setInput("");  //andiamo a pulire gli input dopo che ci sarà l'invio da parte dell'utente
  }

  

  return (
    <>
      <div className="text-center text-danger py-4 bg-success-subtle ">
      <h1>Ciao questa è la tua Lista di elementi </h1>

      <form>
        <div>
          <label htmlFor="">  </label>
          <input type="text" />
        </div>

        <div>
          <button></button>
        </div>
      </form>

      <ul>
        <li></li>
      </ul>
     </div>
    </>
  )
}

export default App
