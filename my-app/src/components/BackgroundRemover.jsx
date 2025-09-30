import React, { useState } from "react";

const BackgroundRemover = () => {
  const [imageFile, setImageFile] = useState(null);
  const [resultImageUrl, setResultImageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle file selection
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    setResultImageUrl(null);
  };

  // Call remove.bg API to remove the image background
  const removeBackground = async () => {
    if (!imageFile) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("image_file", imageFile);
    formData.append("size", "auto"); // you can adjust options per the API docs

    try {
      const response = await fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: {
          "X-Api-Key": "Zf8dNwp9UCCPmT9jBwzgzcQo", // Replace with your remove.bg API key
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Error removing background:", errorText);
        alert("Background removal failed. Check console for details.");
        setLoading(false);
        return;
      }

      // Convert response to a Blob and generate a URL for the result image
      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setResultImageUrl(imageUrl);
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred during background removal.");
    }
    setLoading(false);
  };

  return (
    <div className="background-remover">
      <h2>Remove Image Background</h2>
      <input type="file" accept="image/*" onChange={handleFileChange} />
      {imageFile && (
        <button onClick={removeBackground} disabled={loading}>
          {loading ? "Removing Background..." : "Remove Background"}
        </button>
      )}
      {resultImageUrl && (
        <div className="result">
          <h3>Result:</h3>
          <img
            src={resultImageUrl}
            alt="Background Removed"
            style={{ maxWidth: "100%" }}
          />
        </div>
      )}
    </div>
  );
};

export default BackgroundRemover;
