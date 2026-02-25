import React from "react";

export default function ConditionalRendering() {
  const [message, _setMessage] = React.useState([]);

  function displayMessage() {
    if (message.length === 0) {
      return "You're all caught up!";
    } else if (message.length === 1) {
      return "You have 1 unread message.";
    } else {
      return `You have ${message.length} unread messages.`;
    }
  }
  return <div>{displayMessage()}</div>;
}
