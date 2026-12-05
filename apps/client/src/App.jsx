// import { useState } from 'react'
import walrusMan from './assets/favicon.svg'
import whereIsTheMinifig from './assets/whereIsTheMinifig.jpg'
import './App.css'

function App() {
  // const [count, setCount] = useState(0)

    const date = new Date();
    const year = date.getFullYear();

  return (
    <>
      <header className='flex-row-left sticky-header'>
        <img
          id="walrus-man-icon"
          src={walrusMan}
          alt="Walrus Man minifig icon"
        />        
        <h1>Where's Walrus Man?</h1>
      </header>
      <main>
        <div id="game-board-container">
          <img
            id="game-board-img"
            src={whereIsTheMinifig}
            alt="A crowded picture of Star Wars mini-figures from the first seven Star Wars films"
          />
        </div>
      </main>
      <footer>Mad Muffin Man Design © {year}</footer>
    </>
  );
}

export default App
