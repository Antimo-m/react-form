import 'bootstrap/dist/css/bootstrap.min.css';
import React, { useState } from "react";

function App() {

  const [lista, setLista] = useState([]) //stato lista


  const [input, setInput] = useState("")   //stato input

  const inputChangeHandle = (event) => { //creazione funzione per gestire l'input
    setInput(event.target.value)
  }


  const handleSubmit = (event) => {
    event.preventDefault()



    setLista([...lista, input]);//aggiungiamo l'elemento in lista
    setInput("");  //andiamo a pulire gli input dopo che ci sarà l'invio da parte dell'utente
  }



  return (
    <>
      <div className="text-center  container">
        <div className='bg-success-subtle text-danger py-4'>
          <h1 >Ciao questa è la tua Lista di elementi </h1>
        </div>
        <form onSubmit={handleSubmit}>
          <div className='d-flex justify-content-center py-4 '>
            <label htmlFor="">  </label>
            <input className='form-control w-auto'
              type="text"
              value={input}
              onChange={inputChangeHandle}
              placeholder="Aggiungi qualcosa"
            />
            <button className='btn btn-primary ' type='submit'>Aggiungi</button>
          </div>
        </form>

        <div className='border border-3 py-4 mx-auto bg-dark'>
          <h2 className='py-2'>Lista</h2>
          <ul className='list-unstyled '>
            {lista.map((item, index) => (
              <li className='text-center py-2 text-primary' 
              key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
