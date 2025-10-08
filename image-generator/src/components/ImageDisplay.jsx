import React from "react";

function ImageDisplay({imageUrl}){
    if(!imageUrl) return null;
    return(
     <div>
        <img src={imageUrl} alt="Generated Image" />
         <a href={imageUrl} download="ai-image.png">
        <button>Download</button>
      </a>
     </div>
    )
}

export default ImageDisplay;