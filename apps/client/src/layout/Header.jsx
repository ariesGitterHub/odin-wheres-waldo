import Button from "../components/Button";
import walrusMan from "../assets/favicon.svg";
import starbird from "../assets/starbird.svg";
// import Modal from "./Modal";

export default function Header({ onOpenBonusRound, onOpenStart, onOpenLeaderboard, x, y }) {
  return (
    <header className="flex-row-default flex-jc-between sticky-header">
      <div className="flex-row-default">
        <Button className="bonus-round-button" onClick={onOpenBonusRound}>
          <img
            className="walrus-man-icon"
            src={walrusMan}
            alt="Walrus Man minifig icon"
          />
        </Button>
        <div className="flex-col-start">
          <h1 className="app-title star-wars-text">Where's Walrus Man?</h1>
          <h2 className="app-subtitle">
            (And find a few other, better-known Star Wars characters.)
          </h2>
        </div>
      </div>
      <div className="flex-row-default">
        {/* <button className="start-button">Start</button> */}
        {/* Display coordinates here */}
        <div className="mouse-coordinates">
          <p>{x}</p>
          <p>{y}</p>
        </div>
        <Button className="start-button" onClick={onOpenStart}>
          Start
        </Button>
        {/* <button className="leaderboard-button"><img className="starbird-icon" src={starbird} alt="TODO" /></button> */}
        <Button className="leaderboard-button" onClick={onOpenLeaderboard}>
          <img className="starbird-icon" src={starbird} alt="TODO" />
        </Button>
      </div>
    </header>
  );
}

