import whereIsTheMinifig from "../assets/whereIsTheMinifig.jpg";

    // function TargetReticle(x, y) {
    //     const positionables = {
    //       // position: "fixed",
    //       left: `${x}px`,
    //       top: `${y}px`,
    //     };
    //   return (
    //     <div
    //       className="target-reticle"
    //       style={positionables}
    //       aria-hidden="true"
    //     />
    //   );
    // }

export default function GameBoard(x, y) {
//   const positionables = {
//     // position: "fixed",
//     left: `${x}px`,
//     top: `${y}px`,
// }
  return (
    <main>
      <div id="game-board-container">
        {/* <TargetReticle /> */}
        {/* <div className="target-reticle" style={positionables}></div> */}
        <img
          id="target-image"
          // className="target-reticle"
          src={whereIsTheMinifig}
          alt="A clickable image of a crowded picture of Star Wars mini-figures from the first seven Star Wars films"
        />
      </div>
    </main>
  );
}
