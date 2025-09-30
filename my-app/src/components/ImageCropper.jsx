// import React, { useState, useRef } from "react";
// import ReactCrop from "react-image-crop";
// import "react-image-crop/dist/ReactCrop.css";

// function ImageCropper({ onCropDone }) {
//   const [image, setImage] = useState(null);
//   const [showCropTool, setShowCropTool] = useState(false);
//   // Removed aspect property for free-style cropping
//   const [crop, setCrop] = useState({
//     unit: "%",
//     width: 50,
//   });
//   const [completedCrop, setCompletedCrop] = useState(null);
//   const [croppedImageUrl, setCroppedImageUrl] = useState(null);
//   const imgRef = useRef(null);
//   const canvasRef = useRef(null);

//   const handleImageChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const url = URL.createObjectURL(file);
//       setImage(url);
//       setCroppedImageUrl(null);
//       setShowCropTool(false); // Reset crop tool
//     }
//   };

//   const handleCropNow = () => {
//     if (!completedCrop || !imgRef.current) return;

//     const image = imgRef.current;
//     const canvas = canvasRef.current;

//     const scaleX = image.naturalWidth / image.width;
//     const scaleY = image.naturalHeight / image.height;

//     canvas.width = completedCrop.width;
//     canvas.height = completedCrop.height;

//     const ctx = canvas.getContext("2d");

//     ctx.drawImage(
//       image,
//       completedCrop.x * scaleX,
//       completedCrop.y * scaleY,
//       completedCrop.width * scaleX,
//       completedCrop.height * scaleY,
//       0,
//       0,
//       completedCrop.width,
//       completedCrop.height
//     );

//     const url = canvas.toDataURL("image/jpeg");
//     setCroppedImageUrl(url);
//   };

//   return (
//     <div className="cropper-container">
//       <h2
//         style={{
//           fontSize: "1.5em",
//           color: "#333",
//           marginBottom: "20px",
//           textAlign: "center",
//         }}
//       >
//         UPLOAD IMAGE
//       </h2>
//       <input
//         type="file"
//         accept="image/*"
//         onChange={handleImageChange}
//         style={{
//           display: "block",
//           width: "97%",
//           padding: "10px",
//           margin: "10px 0",
//           border: "2px solid #ccc",
//           borderRadius: "4px",
//           backgroundColor: "#f9f9f9",
//           cursor: "pointer",
//         }}
//       />

//       {/* Show plain image after upload */}
//       {image && !showCropTool && !croppedImageUrl && (
//         <>
//           <div style={{ marginTop: "15px" }}>
//             <img
//               src={image}
//               alt="Uploaded"
//               style={{ maxWidth: "100%", maxHeight: "400px" }}
//             />
//           </div>
//           <div style={{ marginTop: "10px" }}>
//             <button onClick={() => setShowCropTool(true)}>Crop</button>{" "}
//             <button onClick={() => onCropDone(image)}>Skip & Edit</button>
//           </div>
//         </>
//       )}

//       {/* Show cropping tool only after clicking "Crop" */}
//       {showCropTool && (
//         <>
//           <ReactCrop
//             crop={crop}
//             onChange={(newCrop) => setCrop(newCrop)}
//             onComplete={(c) => setCompletedCrop(c)}
//           >
//             <img
//               ref={imgRef}
//               src={image}
//               alt="Crop me"
//               style={{ maxWidth: "100%" }}
//             />
//           </ReactCrop>

//           <div style={{ marginTop: "10px" }}>
//             <button onClick={handleCropNow}>Crop Now</button>
//           </div>
//         </>
//       )}

//       {/* Hidden canvas for cropping */}
//       <canvas ref={canvasRef} style={{ display: "none" }} />

//       {/* Cropped preview */}
//       {croppedImageUrl && (
//         <div className="cropped-preview" style={{ marginTop: "15px" }}>
//           <h3>Cropped Image Preview:</h3>
//           <img
//             src={croppedImageUrl}
//             alt="Cropped"
//             style={{ maxWidth: "100%", marginBottom: "10px" }}
//           />
//           <div>
//             <button onClick={() => onCropDone(croppedImageUrl)}>
//               Use Cropped Image for Editing
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// export default ImageCropper;
import React, { useState, useRef, useEffect } from "react";
import ReactCrop from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";

function ImageCropper({ onCropDone, initialImage }) {
  // If an initialImage is provided (from a redo), use it
  const [image, setImage] = useState(initialImage || null);
  const [showCropTool, setShowCropTool] = useState(false);
  // Removed aspect property for free-style cropping
  const [crop, setCrop] = useState({
    unit: "%",
    width: 50,
  });
  const [completedCrop, setCompletedCrop] = useState(null);
  const [croppedImageUrl, setCroppedImageUrl] = useState(null);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);

  // Update image if initialImage prop changes
  useEffect(() => {
    if (initialImage) {
      setImage(initialImage);
    }
  }, [initialImage]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
      setCroppedImageUrl(null);
      setShowCropTool(false); // Reset crop tool
    }
  };

  const handleCropNow = () => {
    if (!completedCrop || !imgRef.current) return;

    const imageElement = imgRef.current;
    const canvas = canvasRef.current;

    const scaleX = imageElement.naturalWidth / imageElement.width;
    const scaleY = imageElement.naturalHeight / imageElement.height;

    canvas.width = completedCrop.width;
    canvas.height = completedCrop.height;

    const ctx = canvas.getContext("2d");

    ctx.drawImage(
      imageElement,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      completedCrop.width,
      completedCrop.height
    );

    const url = canvas.toDataURL("image/jpeg");
    setCroppedImageUrl(url);
  };

  return (
    <div className="cropper-container">
      <h2
        style={{
          fontSize: "1.5em",
          color: "#333",
          marginBottom: "20px",
          textAlign: "center",
        }}
      >
        UPLOAD IMAGE
      </h2>
      <input
        type="file"
        accept="image/*"
        onChange={handleImageChange}
        style={{
          display: "block",
          width: "97%",
          padding: "10px",
          margin: "10px 0",
          border: "2px solid #ccc",
          borderRadius: "4px",
          backgroundColor: "#f9f9f9",
          cursor: "pointer",
        }}
      />

      {/* Show plain image after upload */}
      {image && !showCropTool && !croppedImageUrl && (
        <>
          <div style={{ marginTop: "15px" }}>
            <img
              src={image}
              alt="Uploaded"
              style={{ maxWidth: "100%", maxHeight: "400px" }}
            />
          </div>
          <div style={{ marginTop: "10px" }}>
            <button onClick={() => setShowCropTool(true)}>Crop</button>{" "}
            {/* Pass both original and cropped (same image) */}
            <button
              onClick={() => onCropDone({ original: image, cropped: image })}
            >
              Skip & Edit
            </button>
          </div>
        </>
      )}

      {/* Show cropping tool only after clicking "Crop" */}
      {showCropTool && (
        <>
          <ReactCrop
            crop={crop}
            onChange={(newCrop) => setCrop(newCrop)}
            onComplete={(c) => setCompletedCrop(c)}
          >
            <img
              ref={imgRef}
              src={image}
              alt="Crop me"
              style={{ maxWidth: "100%" }}
            />
          </ReactCrop>

          <div style={{ marginTop: "10px" }}>
            <button onClick={handleCropNow}>Crop Now</button>
          </div>
        </>
      )}

      {/* Hidden canvas for cropping */}
      <canvas ref={canvasRef} style={{ display: "none" }} />

      {/* Cropped preview */}
      {croppedImageUrl && (
        <div className="cropped-preview" style={{ marginTop: "15px" }}>
          <h3>Cropped Image Preview:</h3>
          <img
            src={croppedImageUrl}
            alt="Cropped"
            style={{ maxWidth: "100%", marginBottom: "10px" }}
          />
          <div>
            <button
              onClick={() =>
                onCropDone({ original: image, cropped: croppedImageUrl })
              }
            >
              Use Cropped Image for Editing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ImageCropper;