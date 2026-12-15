import { useState } from "react";
import { useEffect } from "react";

import "./App.css";
import Header from "./layout/Header";
import GameBoard from "./layout/GameBoard";
import Modal from "./layout/Modal";
import Footer from "./layout/Footer";

export default function App() {
  // const [count, setCount] = useState(0)
  // const [count, setCount] = useState(0)
  // const [count, setCount] = useState(0)
  // const [count, setCount] = useState(0)
  // const [count, setCount] = useState(0)

  const [showModal, setShowModal] = useState({
    show: false,
    // type: null,
    heading: "",
    // message: "",
  });

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  // const [coords, setCoords] = useState(null);

  // const image = document.getElementById("target-image");

  useEffect(() => {
    const image = document.getElementById("target-image");
    // const handleWindowMouseMove = (event) => {
    const handleImageMouseMove = (event) => {
      const imageCoords = event.target;

      // Get the image's position and size relative to the viewport
      const rect = imageCoords.getBoundingClientRect();

      // Calculate click coordinates relative to the image's top-left corner
      const displayedX = event.clientX - rect.left;
      const displayedY = event.clientY - rect.top;

      // Get original image dimensions (from the image file)
      const originalWidth = image.naturalWidth;
      const originalHeight = image.naturalHeight;

      // Get displayed image dimensions (on-screen size)
      const displayedWidth = image.offsetWidth;
      const displayedHeight = image.offsetHeight;

      // Calculate scaling factors (original / displayed)
      const scaleX = originalWidth / displayedWidth;
      const scaleY = originalHeight / displayedHeight;

      // Convert displayed coordinates to original image coordinates
      const originalX = displayedX * scaleX;
      const originalY = displayedY * scaleY;

      setCoords({
        // x: event.clientX,
        // y: event.clientY,
        // x: displayedX,
        // y: displayedY,
        // x: originalX,
        // y: originalY,
        x: `x: ${originalX.toFixed(2)}`,
        y: `y: ${originalY.toFixed(2)}`
      });
    };;;
    // window.addEventListener("mousemove", handleWindowMouseMove);
    image.addEventListener("mousemove", handleImageMouseMove);

    return () => {
      // window.removeEventListener("mousemove", handleWindowMouseMove);
      image.removeEventListener("mousemove", handleImageMouseMove);
    };
  }, []);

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
        x={coords.x}
        y={coords.y}
      />
      {/* <div className="mouse-coordinates">
        <p>
          Mouse is at:{" "}
          <b>
            ({coords.x}, {coords.y})
          </b>
        </p>
      </div> */}
      <GameBoard />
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
