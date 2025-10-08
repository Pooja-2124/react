import React, { useState } from "react";

function PromptInput({ onGenerate }) {
  const [prompt, setPrompt] = useState("");

  function handleSend() {
    if (!prompt) {
      alert("Please enter a prompt");
      return;
    }
    onGenerate(prompt); // send prompt to parent
    setPrompt(""); // clear input
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Enter Image Prompt here"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}

export default PromptInput;
