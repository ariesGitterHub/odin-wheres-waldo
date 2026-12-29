import Button from "../components/Button";
import close from "../assets/close.svg";

function targetContentAndButtons(heading) {
  if (heading === "Who is that?") {
    return (
      <>
        <div className="target-name-col">
          <div className="target-name-row">
            <img src="" alt="" />
            <Button>Mini-fig 1</Button>
          </div>
          <div className="target-name-row">
            <img src="" alt="" />
            <Button>Mini-fig 2</Button>
          </div>
          <div className="target-name-row">
            <img src="" alt="" />
            <Button>Mini-fig 3</Button>
          </div>
        </div>
        {/* <div className="modal-buttons">
          <Button className="start-button">Start Game Session</Button>
        </div> */}
      </>
    );
  } else {
    return (
      <>
        <p>"NO CONTENT"</p>
      </>
    );
  }
}

export default function Target({ heading, onClose, x, y, onTargetClick }) {
  // const positionables = { position: "fixed", top: "10%", left: "10%" };
  const positionables = { position: "fixed", left: `${x}px`, top: `${y}px` };
  return (
    
    // <div
      // className="target-overlay"
      // className="target-overlay"
      // role="dialog"
      // aria-modal="true"
      // aria-labelledby="modal-heading"
    // >
    <>
      {/* <div className="crosshairs">X</div> */}
      <div className="target" style={positionables}>
        {/* <div className="target"> */}
        <div className="target-header">
          {/* <h1>Game Directions</h1> */}
          <h1>{heading}</h1>
          {/* <Button className="close-button" onClick={onClose}>
            <img className="close-icon" src={close} alt="TODO" />
          </Button> */}
        </div>
        {targetContentAndButtons(heading)}
        <br />
        <div className="mouse-coordinates">
          <p>{x}</p>
          <p>{y}</p>
        </div>
      </div>
    </>      
    // </div>

  );
}