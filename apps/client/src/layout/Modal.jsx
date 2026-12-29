import Button from "../components/Button";
import close from "../assets/close.svg";

function modalContentAndButtons(heading) {
  if (heading === "Game Directions") {
    return (
      <>
        <div className="modal-directions">
          <ol className="modal-list">
            <li>
              Search the Game Board picture to find the Lego mini-fig of{" "}
              <em>Walrus Man</em> (a.k.a. Ponda Baba, the Aqualish thug from
              Episode IV: A New Hope).{" "}
            </li>
            <li>
              Once you click on a suspected search target you will see a list of
              other Star Wars characters that need to be found.{" "}
            </li>
            <li>
              Find all the characters and see if your time is fast enough to
              qualify for the leaderboard of the 10 best times!
            </li>
            <li>
              Click <strong>Start Game Session</strong> below to begin, or{" "}
              <strong>Quit</strong> above to end the game at any time.
            </li>
          </ol>
        </div>
        <div className="modal-buttons">
          <Button className="start-button">Start Game Session</Button>
        </div>
      </>
    );
  } else if (heading === "Bonus Round!") {
    return (
      <>
        <div className="modal-directions">
          <ol className="modal-list">
            <li>
              Congratulations on finding the hidden bonus round! Find all 13{" "}
              <em>Kyber Crystal</em> bricks and see if you are fast
              enough to make the cut.
            </li>
            <li>
              TODO - add db API call and list top 3 times below.
            </li>
            <li>
              TODO - include a pic of a kyber brick (make the svg) above or
              below somewhere
            </li>
          </ol>
        </div>
        <div className="modal-buttons">
          <Button className="start-button">Start Bonus Round</Button>
        </div>
      </>
    );
  } else if (heading === "Leaderboard") {
    return (
      <>
        <div className="modal-leaderboard">
          <p>TODO - API call to get top 5 times with player names</p>
        </div>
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

export default function Modal({ heading, onClose }) {
  return (
    <div
      className="modal-overlay"
      // role="dialog"
      // aria-modal="true"
      // aria-labelledby="modal-heading"
    >
      <div className="modal">
        <div className="modal-header">
          {/* <h1>Game Directions</h1> */}
          <h1 className="star-wars-text">{heading}</h1>
          <Button className="close-button" onClick={onClose}>
            <img className="close-icon" src={close} alt="TODO" />
          </Button>
        </div>
        {modalContentAndButtons(heading)}
      </div>
    </div>
  );
}

// <Modal test="booger" />

// import styles from "../styles/Modal.module.css"; //
// import Button from "../utils/Button";

// export default function Modal({ heading, message, onReset, onClose, type }) {
//   return (
//     <div
//       className={styles.modalOverlay}
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="modal-heading"
//     >
//       <div className={styles.modal}>
//         <h2 id="modal-heading">{heading}</h2>
//         <p>{message}</p>
//         <div className={styles.modalButtons}>
//           {type === "game-directions" ? (
//             <Button onClick={onClose}>Close Game Directions</Button>
//           ) : (
//             <Button onClick={onReset}>Reset Game</Button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
