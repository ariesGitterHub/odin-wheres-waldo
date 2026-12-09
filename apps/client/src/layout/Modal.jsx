import Button from "../components/Button";

export default function Modal({onClose}) {
  return (
    <div
      className="modal-overlay"
      // role="dialog"
      // aria-modal="true"
      // aria-labelledby="modal-heading"
    >
      <div className="modal">
        <div className="modal-header">
          <h1>Game Directions</h1>
          <Button className="close-modal-button" onClick={onClose}>
            ✖
          </Button>
        </div>
        <div className="modal-content">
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
              Find all the characters to see if your time is fast enough to
              qualify for the leaderboard of the 10 best times!
            </li>
            <li>
              Click <strong>Start Game</strong> below to begin, or{" "}
              <strong>Quit Game</strong> above to end the game at any time.
            </li>
          </ol>
        </div>

        {/* <div className={styles.modalButtons}>
          {type === "game-directions" ? (
            <Button onClick={onClose}>Close Game Directions</Button>
          ) : (
            <Button onClick={onReset}>Reset Game</Button>
          )}
        </div> */}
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