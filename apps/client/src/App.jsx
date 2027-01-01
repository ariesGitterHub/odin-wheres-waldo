import { use, useState } from "react";
import { useEffect } from "react";

import "./App.css";
import Header from "./layout/Header";
import GameBoard from "./layout/GameBoard";
import Modal from "./layout/Modal";
import Target from "./layout/Target";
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


  // TODO - rename this
  const [showTarget, setShowTarget] = useState({
    show: false,
    heading: "",
  });

  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [targetReticle, setTargetReticle] = useState({ x: null, y: null });
  
  // const [showTargetReticle, setShowTargetReticle] = useState({
  //     show: false,
  //   });

  const [targetCoords, setTargetCoords] = useState({ x: 0, y: 0 });
  // const [coords, setCoords] = useState(null);

  // const image = document.getElementById("target-image");

  // The useEffect below derives the coordinates at any screen size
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

    // function handleShowTargetReticle() {
    //   // setShowModal(false);
    //   setShowTargetReticle({
    //     show: true,
    //     // type: null,
    //     // heading: "Who is that?",
    //     // message: ""
    //   });
    // }

    // The useEffect below manages the target reticle over the #target-image
    useEffect(() => {
      const image = document.getElementById("target-image");

      const handleImageMouseMove = (event) => {
        // handleShowTargetReticle()
        const actualScreenX2 = event.clientX;
        const actualScreenY2 = event.clientY;

        setTargetReticle({
          x: actualScreenX2,
          y: actualScreenY2,
        });

           console.log("actualScreenX2: ", actualScreenX2);
           console.log("actualScreenY2: ", actualScreenY2);

      };
        // window.addEventListener("mousemove", handleWindowMouseMove);
        image.addEventListener("mousemove", handleImageMouseMove);
        // image.addEventListener("click", handleImageMouseMove);
        // window.addEventListener("click", handleImageMouseMove);

        return () => {
          // window.removeEventListener("mousemove", handleWindowMouseMove);
          image.removeEventListener("mousemove", handleImageMouseMove);
          // image.removeEventListener("click", handleImageMouseMove);
          // window.removeEventListener("click", handleImageMouseMove);
        };
  
    }, [])

    function TargetReticle(x, y) {
      const positionables = {
        // position: "fixed",
        left: `${x}px`,
        top: `${y}px`,
      };
      return (
        <div
          className="target-reticle"
          style={positionables}
          aria-hidden="true"
        />
      );
    }
    // function TargetReticle(x, y) {
    //   const positionables = {
    //     // position: "fixed",
    //     left: `${x}px`,
    //     top: `${y}px`,
    //   };

    //   return (
    //     <div
    //       className="target-reticle"
    //       style={positionables}
    //       aria-hidden="true"
    //     >HI!</div>
    //   );
    // }

    function handleTarget() {
      // setShowModal(false);
      setShowTarget({
        show: true,
        // type: null,
        heading: "Who is that?",
        // message: ""
      });
    }

    // The useEffect below pinpoints where the target modal pops up in the viewport
  useEffect(() => {
    const image = document.getElementById("target-image");
    // const handleWindowMouseMove = (event) => {
    
    const handleImageMouseClick = (event) => {
      handleTarget()
      // const imageTargetCoords = event.target;

      // Get the image's position and size relative to the viewport
      // const rect = imageTargetCoords.getBoundingClientRect();

      // Calculate click coordinates relative to the image's top-left corner
      // const displayedX = event.clientX - rect.left;
      // const displayedY = event.clientY - rect.top;
      // const displayedX = event.clientX;
      // const displayedY = event.clientY;

      const actualScreenX = event.clientX;
      const actualScreenY = event.clientY;
      
      // Get original image dimensions (from the image file)
      // const originalWidth = image.naturalWidth; // 3000
      // const originalHeight = image.naturalHeight; // 4500

      // Get displayed image dimensions (on-screen size)
      // const displayedWidth = image.offsetWidth; 
      // const displayedHeight = image.offsetHeight; 

      // Calculate scaling factors (original / displayed), the multiplier...
      // const scaleX = originalWidth / displayedWidth;
      // const scaleY = originalHeight / displayedHeight;

      // Convert displayed coordinates to original image coordinates
      // const originalX = displayedX * scaleX;
      // const originalY = displayedY * scaleY;

      setTargetCoords({
        // x: event.clientX,
        // y: event.clientY,
        // x: displayedX,
        // y: displayedY,
        // x: originalX,
        // y: originalY,
        // x: `x: ${originalX.toFixed(2)}`,
        // y: `y: ${originalY.toFixed(2)}`
        // x: originalX,
        // y: originalY
        x: actualScreenX,
        y: actualScreenY
      });

        // console.log("event.target", event.target)

        // console.log("event.clientX", event.clientX)
        // console.log("rect.left", rect.left);
        // console.log("event.clientY", event.clientY);
        // console.log("rect.top", rect.top);

        // console.log("displayedX: ", displayedX);
        // console.log("displayedY: ", displayedY);

        // console.log("originalWidth: ", originalWidth);
        // console.log("originalHeight: ", originalHeight);

        // console.log("displayedWidth: ", displayedWidth);
        // console.log("displayedHeight: ", displayedHeight);

        // console.log("scaleX: ", scaleX);
        // console.log("scaleY: ", scaleY);
        
        // console.log("originalX: ", originalX);
        // console.log("originalY: ", originalY);

        console.log("actualScreenX: ", actualScreenX);
        console.log("actualScreenY: ", actualScreenY);
    };

    // const target = document.querySelector(".target");
    // target.

    // window.addEventListener("mousemove", handleWindowMouseMove);
    image.addEventListener("click", handleImageMouseClick);

    return () => {
      // window.removeEventListener("mousemove", handleWindowMouseMove);
      image.removeEventListener("click", handleImageMouseClick);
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

  function handleClose() {
    // setShowModal(false);
    setShowModal({
      show: false,
      heading: "",
    });
    setShowTarget({
      show: false,
      heading: "",
    });
  }

  // function handleTarget() {
  //   // setShowModal(false);
  //   setShowTarget({
  //     show: true,
  //     // type: null,
  //     heading: "Who is that?",
  //     // message: ""
  //   });
  // }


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

      <TargetReticle 
        x={targetReticle.x} 
        y={targetReticle.y} 
      />

      <GameBoard
        // x={targetReticle.x}
        // y={targetReticle.y}
      />
      <Footer />
      {showModal.show && (
        <Modal
          // type={showModal.type}
          heading={showModal.heading}
          // message={showModal.message}
          // onReset={handleResetGame}
          onClose={handleClose}
        />
      )}
      {showTarget.show && (
        <Target
          // type={showModal.type}
          heading={showTarget.heading}
          // message={showModal.message}
          // onReset={handleResetGame}
          onClose={handleClose}
          x={targetCoords.x}
          y={targetCoords.y}
        />
      )}
    </>
  );
}
