// import { useState } from 'react'
import whereIsTheMinifig from './assets/whereIsTheMinifig.jpg'
import './App.css'
import Header from './layout/Header';
import Footer from './layout/Footer';

export default function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <main>
        <div id="game-board-container">
          <img
            id="game-board-img"
            src={whereIsTheMinifig}
            alt="A crowded picture of Star Wars mini-figures from the first seven Star Wars films"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

