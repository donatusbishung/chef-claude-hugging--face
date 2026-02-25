import React from "react";

export default function Ternary() {
  const [isGoingOut, setIsGoingOut] = React.useState(false);
  function handleClick() {
    setIsGoingOut((prevState) => !prevState);
  }
  return (
    <main>
      <h1>Do i feel like going out tonight?</h1>
      <button onClick={handleClick}>{isGoingOut ? "Yes" : "No"}</button>
    </main>
  );
}
