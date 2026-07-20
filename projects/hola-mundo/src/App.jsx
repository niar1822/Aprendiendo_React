import "./App.css";
import TwitterFollowCard from "./TwitterFollowCard.jsx";

export function App() {
  return (
    <>
      <TwitterFollowCard
        userName="kikobeats"
        name="Miguel Ángel Durán"
        isFollowing
      />
      <TwitterFollowCard
        userName="kikobeats"
        name="Miguel Ángel Durán"
        isFollowing
      />
      <TwitterFollowCard
        userName="ManuelAlvarez"
        name="Manuel Álvarez"
        isFollowing={false}
      />
    </>
  );
}
