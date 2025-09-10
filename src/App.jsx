import React, { useState } from "react";

function App() {
  const [show, setShow] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1> Conditional Rendering</h1>

      <button
        onClick={() => setShow(!show)}
        style={{
          padding: "10px 20px",
          margin: "10px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        {show ? "Hide Message" : "Show Message"}
      </button>

      {/* Conditional Rendering */}
      {show && (
        <div style={{ marginTop: "20px", fontSize: "18px", color: "green" }}>
           Hello Lakshmi! This is a toggled component.
        </div>
      )}
    </div>
  );
}

export default App;
