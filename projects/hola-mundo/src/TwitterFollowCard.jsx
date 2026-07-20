import { useState } from "react";

export default function TwitterFollowCard({ userName, name, isFollowing }) {
  const [isFollowingState, setIsFollowingState] = useState(isFollowing);

  const handleClick = () => {
    setIsFollowingState(!isFollowingState);
  };

  const buttonText = isFollowingState ? "siguiendo" : "seguir";

  console.log(isFollowingState);

  return (
    <article className="tw-FollowCard">
      <header className="tw-FollowCard-header">
        <img
          className="tw-FollowCard-Avatar"
          alt="Avatar de React"
          src={`https://unavatar.io/${userName}`}
        />
        <div className="tw-FollowCard-info">
          <strong>{name}</strong>
          <span className="tw-FollowCard-infoUsername">@{userName}</span>
        </div>
      </header>

      <aside>
        <button
          className={`tw-FollowCard-Button ${isFollowingState ? "Is-following" : "Is-not-following"}`}
          onClick={handleClick}
        >
          {buttonText}
        </button>
      </aside>
    </article>
  );
}
