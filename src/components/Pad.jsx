import React from "react";

export default function Pad({ color, on, togglePad }) {
  return (
    <button
      onClick={togglePad}
      className={on ? "on" : ""}
      style={{ backgroundColor: color }}
    ></button>
  );
}
