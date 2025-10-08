import React, { useState } from "react";
import PromptInput from "./components/PromptInput.jsx";
import ImageDisplay from "./components/ImageDisplay.jsx";
import "./App.css";

function App() {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const generateImage = async (prompt) => {
    if (!prompt) return;
    setLoading(true);

    try {
      // Build the payload for Stability AI
      const payload = {
        prompt: prompt,
        output_format: "webp",
        width: 512,
        height: 512,
        samples: 1
      };

      const response = await fetch(
        "https://api.stability.ai/v2beta/stable-image/generate/ultra",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${import.meta.env.VITE_STABILITY_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`Error: ${response.status} - ${errorData?.message}`);
      }

const data = await response.json();

if (!response.ok) {
  throw new Error(`Error: ${response.status} - ${data?.message}`);
}


if (data?.artifacts && data.artifacts.length > 0) {
  setImageUrl(`data:image/webp;base64,${data.artifacts[0].base64}`);
} else {
  console.error("No image returned", data);
  alert("Failed to generate image. Check console for details.");
}


    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1>Stability AI Image Generator</h1>
      <PromptInput onGenerate={generateImage} />
      {loading && <p className="loading-text">Generating image...</p>}
      {imageUrl && <ImageDisplay imageUrl={imageUrl} />}
    </div>
  );
}

export default App;
