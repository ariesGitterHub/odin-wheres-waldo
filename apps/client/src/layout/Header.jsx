import walrusMan from "../assets/favicon.svg";
import starbird from "../assets/starbird.svg";
// import Modal from "./Modal";

export default function Header() {
  return (
    <>
      <header className="flex-row-default flex-jc-between sticky-header">
        <div className="flex-row-default">
          <img
            className="walrus-man-icon"
            src={walrusMan}
            alt="Walrus Man minifig icon"
          />
          <div className="flex-col-start">
            <h1 className="app-title">Where's Walrus Man?</h1>
            <h2 className="app-subtitle">
              (And a few other, better-known Star Wars characters.)
            </h2>
          </div>
        </div>
        <div className="flex-row-default">
          <button className="start-button">Start</button>
          <button className="leaderboard-button"><img className="starbird-icon" src={starbird} alt="TODO" /></button>
        </div>
      </header>
    </>
  );
}

