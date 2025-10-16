import React, { useState } from "react";
import "./app.css";

function App() {
  // Message shows the scenario after conflict resolution
  const [message, setMessage] = useState("Welcome Alice & Bob! Change from both branches is now merged.");

  return (
    <div className="container">
      <h1>{message}</h1>
      {/* Button text shows Bob's change, message shows Alice's change */}
      <button
        className="main-button"
        onClick={() => setMessage("Button clicked! Merge conflict resolved.")}
      >
        Click to resolve
      </button>
    </div>
  );
}

export default App;
