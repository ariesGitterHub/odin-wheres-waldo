import whereIsTheMinifig from "../assets/whereIsTheMinifig.jpg";

export default function GameBoard() {
  return (
    <main>
      <div id="game-board-container">
        <img
          id="target-image"
          src={whereIsTheMinifig}
          alt="A clickable image of a crowded picture of Star Wars mini-figures from the first seven Star Wars films"
        />
      </div>
    </main>
  );
}
