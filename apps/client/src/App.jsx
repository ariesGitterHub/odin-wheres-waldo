import { useState } from 'react'
import whereIsTheMinifig from './assets/whereIsTheMinifig.jpg'
import './App.css'
import Header from './layout/Header';
import Modal from './layout/Modal';
import Footer from './layout/Footer';

export default function App() {
  // const [count, setCount] = useState(0)

  const [showModal, setShowModal] = useState({
    show: false,
    // type: null,
    heading: "",
    // message: "",
  });  

function handleStartButton() {
  // setShowModal(false);
  setShowModal({
    show: true,
    // type: null,
    heading: "Game Directions",
    // message: ""
  });
} 

function handleLeaderboardButton() {
  // setShowModal(false);
  setShowModal({
    show: true,
    // type: null,
    heading: "Leaderboard",
    // message: ""
  });
} 

function handleBonusRoundButton() {
  // setShowModal(false);
  setShowModal({
    show: true,
    // type: null,
    heading: "Bonus Round!",
    // message: ""
  });
} 

function handleCloseModal() {
  // setShowModal(false);
  setShowModal({ 
    show: false, 
    // type: null, 
    heading: "", 
    // message: "" 
  });
} 

  return (
    <>
      <Header
        onOpenStart={handleStartButton}
        onOpenLeaderboard={handleLeaderboardButton}
        onOpenBonusRound={handleBonusRoundButton}
      />
      {/* <Modal /> */}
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
      {showModal.show && (
        <Modal
          // type={showModal.type}
          heading={showModal.heading}
          // message={showModal.message}
          // onReset={handleResetGame}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

