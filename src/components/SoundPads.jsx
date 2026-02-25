import React from "react";
import pads from "../pads";
import Pads from "./Pad";

export default function SoundPads() {
  const [padData, setPadData] = React.useState(pads);

  const togglePad = (id) => {
    setPadData((prevPadData) =>
      prevPadData.map((pad) => (pad.id === id ? { ...pad, on: !pad.on } : pad)),
    );
  };

  const btnElements = padData.map((pad) => {
    return (
      <Pads
        key={pad.id}
        color={pad.color}
        on={pad.on}
        togglePad={() => togglePad(pad.id)}
      />
    );
  });

  return (
    <main>
      <div className="pad-container">{btnElements}</div>
    </main>
  );
}
