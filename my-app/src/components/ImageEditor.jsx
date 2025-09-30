// import React, { useState, useRef, useEffect } from "react";

// const ImageEditor = () => {
//   const [imageSrc, setImageSrc] = useState(null);
//   const [padding, setPadding] = useState(20);
//   const [logoPosition, setLogoPosition] = useState({ x: 20, y: 20 });
//   const [dragging, setDragging] = useState(false);
//   const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const logoRef = useRef(null);

//   // Image handling
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         setImageSrc(event.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Dragging logic
//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     const logoRect = logoRef.current.getBoundingClientRect();
//     setDragOffset({
//       x: e.clientX - logoRect.left,
//       y: e.clientY - logoRect.top,
//     });
//     setDragging(true);
//   };

//   const handleMouseMove = (e) => {
//     if (!dragging || !containerRef.current) return;

//     const containerRect = containerRef.current.getBoundingClientRect();
//     const logoRect = logoRef.current.getBoundingClientRect();

//     let x = e.clientX - containerRect.left - dragOffset.x;
//     let y = e.clientY - containerRect.top - dragOffset.y;

//     x = Math.max(0, Math.min(x, containerRect.width - logoRect.width));
//     y = Math.max(0, Math.min(y, containerRect.height - logoRect.height));

//     setLogoPosition({ x, y });
//   };

//   // Download handler
//   const handleDownload = () => {
//     const canvas = document.createElement("canvas");
//     const ctx = canvas.getContext("2d");
//     const container = containerRef.current;

//     // Set fixed output size
//     const OUTPUT_SIZE = 1024;
//     canvas.width = OUTPUT_SIZE;
//     canvas.height = OUTPUT_SIZE;

//     // Calculate scale factor
//     const containerWidth = container.clientWidth;
//     const scaleFactor = OUTPUT_SIZE / containerWidth;

//     const img = new Image();
//     img.src = imageSrc;

//     img.onload = () => {
//       // Draw white background
//       ctx.fillStyle = "white";
//       ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

//       // Calculate image dimensions with padding
//       const paddedSize = OUTPUT_SIZE - padding * 2;
//       const scale = Math.min(paddedSize / img.width, paddedSize / img.height);
//       const width = img.width * scale;
//       const height = img.height * scale;

//       // Center the image
//       const x = padding + (paddedSize - width) / 2;
//       const y = padding + (paddedSize - height) / 2;

//       ctx.drawImage(img, x, y, width, height);

//       // Add logo
//       const logo = new Image();
//       logo.src = "/logo/logo.png";
//       logo.onload = () => {
//         // Scale logo position and size
//         const logoX = logoPosition.x * scaleFactor;
//         const logoY = logoPosition.y * scaleFactor;
//         const logoWidth = logoRef.current.offsetWidth * scaleFactor;
//         const logoHeight = logoRef.current.offsetHeight * scaleFactor;

//         ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);

//         // Create download
//         const link = document.createElement("a");
//         link.download = `product-${Date.now()}.png`;
//         link.href = canvas.toDataURL();
//         link.click();
//       };
//     };
//   };

//   // Event listeners
//   useEffect(() => {
//     if (dragging) {
//       document.addEventListener("mousemove", handleMouseMove);
//       document.addEventListener("mouseup", () => setDragging(false));
//     }
//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove);
//       document.removeEventListener("mouseup", () => setDragging(false));
//     };
//   }, [dragging]);

//   return (
//     <div className="image-editor">
//       <div className="controls">
//         <div className="upload-section">
//           <input type="file" onChange={handleImageUpload} accept="image/*" />
//           {/* <div className="upload-hint">
//             <small>Images will be converted to 1024×1024 pixels</small>
//           </div> */}
//         </div>

//         <div className="padding-control">
//           <label>Padding: {padding}px</label>
//           <input
//             type="range"
//             min="0"
//             max="100"
//             value={padding}
//             onChange={(e) => setPadding(parseInt(e.target.value))}
//           />
//         </div>

//         <button onClick={handleDownload} disabled={!imageSrc}>
//           Download 
//         </button>
//       </div>

//       {imageSrc && (
//         <div
//           className="image-container"
//           ref={containerRef}
//           style={{ padding: `${padding}px` }}
//         >
//           <img src={imageSrc} alt="Uploaded content" />
//           <img
//             src="/logo/logo.png"
//             ref={logoRef}
//             alt="Logo"
//             style={{
//               position: "absolute",
//               left: `${logoPosition.x}px`,
//               top: `${logoPosition.y}px`,
//               cursor: dragging ? "grabbing" : "grab",
//               height: "35px",
//             }}
//             onMouseDown={handleMouseDown}
//           />
//         </div>
//       )}

     
//     </div>
//   );
// };

// export default ImageEditor;

// import React, { useState, useRef, useEffect } from "react";

// const ImageEditor = ({ imageSrc: initialImageSrc }) => {
//   const [imageSrc, setImageSrc] = useState(initialImageSrc || null);
//   const [padding, setPadding] = useState(20);
//   const [logoPosition, setLogoPosition] = useState({ x: 20, y: 20 });
//   const [dragging, setDragging] = useState(false);
//   const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

//   const containerRef = useRef(null);
//   const logoRef = useRef(null);

//   useEffect(() => {
//     if (initialImageSrc) {
//       setImageSrc(initialImageSrc);
//     }
//   }, [initialImageSrc]);

//   // Allow image upload if no image is provided via props
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         setImageSrc(event.target.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   // Logo dragging logic
//   const handleMouseDown = (e) => {
//     e.preventDefault();
//     const logoRect = logoRef.current.getBoundingClientRect();
//     setDragOffset({
//       x: e.clientX - logoRect.left,
//       y: e.clientY - logoRect.top,
//     });
//     setDragging(true);
//   };

//   const handleMouseMove = (e) => {
//     if (!dragging || !containerRef.current) return;

//     const containerRect = containerRef.current.getBoundingClientRect();
//     const logoRect = logoRef.current.getBoundingClientRect();

//     let x = e.clientX - containerRect.left - dragOffset.x;
//     let y = e.clientY - containerRect.top - dragOffset.y;

//     x = Math.max(0, Math.min(x, containerRect.width - logoRect.width));
//     y = Math.max(0, Math.min(y, containerRect.height - logoRect.height));

//     setLogoPosition({ x, y });
//   };

//   // Download handler to export the final image as 1024x1024
//   const handleDownload = () => {
//     const canvas = document.createElement("canvas");
//     const ctx = canvas.getContext("2d");
//     const OUTPUT_SIZE = 1024;
//     canvas.width = OUTPUT_SIZE;
//     canvas.height = OUTPUT_SIZE;

//     const container = containerRef.current;
//     const containerWidth = container.clientWidth;
//     const scaleFactor = OUTPUT_SIZE / containerWidth;

//     const img = new Image();
//     img.src = imageSrc;

//     img.onload = () => {
//       // Fill background with white
//       ctx.fillStyle = "white";
//       ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

//       // Calculate image dimensions within the padded area
//       const paddedSize = OUTPUT_SIZE - padding * 2;
//       const scale = Math.min(paddedSize / img.width, paddedSize / img.height);
//       const width = img.width * scale;
//       const height = img.height * scale;
//       const x = padding + (paddedSize - width) / 2;
//       const y = padding + (paddedSize - height) / 2;

//       ctx.drawImage(img, x, y, width, height);

//       // Add the logo overlay
//       const logo = new Image();
//       logo.src = "/logo/logo.png";
//       logo.onload = () => {
//         const logoX = logoPosition.x * scaleFactor;
//         const logoY = logoPosition.y * scaleFactor;
//         const logoWidth = logoRef.current.offsetWidth * scaleFactor;
//         const logoHeight = logoRef.current.offsetHeight * scaleFactor;

//         ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);

//         // Trigger download
//         const link = document.createElement("a");
//         link.download = `product-${Date.now()}.png`;
//         link.href = canvas.toDataURL("image/jpeg", 1.0);
//         link.click();
//       };
//     };
//   };

//   // Document-level mouse event listeners for dragging
//   useEffect(() => {
//     if (dragging) {
//       document.addEventListener("mousemove", handleMouseMove);
//       document.addEventListener("mouseup", () => setDragging(false));
//     }
//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove);
//       document.removeEventListener("mouseup", () => setDragging(false));
//     };
//   }, [dragging]);

//   return (
//     <div className="image-editor">
//       <div className="controls">
//         {/* Show file upload if no image is provided */}
//         {!imageSrc && (
//           <div className="upload-section">
//             <input type="file" onChange={handleImageUpload} accept="image/*" />
//           </div>
//         )}

//         <div className="padding-control">
//           <label>Padding: {padding}px</label>
//           <input
//             type="range"
//             min="0"
//             max="100"
//             value={padding}
//             onChange={(e) => setPadding(parseInt(e.target.value))}
//           />
//         </div>

//         <button onClick={handleDownload} disabled={!imageSrc}>
//           Download Edited Image (1024x1024)
//         </button>
//       </div>

//       {imageSrc && (
//         <div
//           className="image-container"
//           ref={containerRef}
//           style={{ padding: `${padding}px` }}
//         >
//           <img src={imageSrc} alt="Content" className="content-image" />
//           <img
//             src="/logo/logo.png"
//             ref={logoRef}
//             alt="Logo"
//             className="logo"
//             onMouseDown={handleMouseDown}
//             style={{ left: `${logoPosition.x}px`, top: `${logoPosition.y}px` }}
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default ImageEditor;
import React, { useState, useRef, useEffect } from "react";

const ImageEditor = ({ imageSrc: initialImageSrc, onRedoCrop, onNewImage }) => {
  const [imageSrc, setImageSrc] = useState(initialImageSrc || null);
  const [padding, setPadding] = useState(20);
  const [logoPosition, setLogoPosition] = useState({ x: 20, y: 20 });
  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const containerRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    if (initialImageSrc) {
      setImageSrc(initialImageSrc);
    }
  }, [initialImageSrc]);

  // Allow image upload if no image is provided via props
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImageSrc(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Logo dragging logic
  const handleMouseDown = (e) => {
    e.preventDefault();
    const logoRect = logoRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - logoRect.left,
      y: e.clientY - logoRect.top,
    });
    setDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!dragging || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const logoRect = logoRef.current.getBoundingClientRect();

    let x = e.clientX - containerRect.left - dragOffset.x;
    let y = e.clientY - containerRect.top - dragOffset.y;

    x = Math.max(0, Math.min(x, containerRect.width - logoRect.width));
    y = Math.max(0, Math.min(y, containerRect.height - logoRect.height));

    setLogoPosition({ x, y });
  };

  // Download handler to export the final image as 1024x1024
  const handleDownload = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const OUTPUT_SIZE = 1024;
    canvas.width = OUTPUT_SIZE;
    canvas.height = OUTPUT_SIZE;

    const container = containerRef.current;
    const containerWidth = container.clientWidth;
    const scaleFactor = OUTPUT_SIZE / containerWidth;

    const img = new Image();
    img.src = imageSrc;

    img.onload = () => {
      // Fill background with white
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

      // Calculate image dimensions within the padded area
      const paddedSize = OUTPUT_SIZE - padding * 2;
      const scale = Math.min(paddedSize / img.width, paddedSize / img.height);
      const width = img.width * scale;
      const height = img.height * scale;
      const x = padding + (paddedSize - width) / 2;
      const y = padding + (paddedSize - height) / 2;

      ctx.drawImage(img, x, y, width, height);

      // Add the logo overlay
      const logo = new Image();
      logo.src = "/logo/logo.png";
      logo.onload = () => {
        const logoX = logoPosition.x * scaleFactor;
        const logoY = logoPosition.y * scaleFactor;
        const logoWidth = logoRef.current.offsetWidth * scaleFactor;
        const logoHeight = logoRef.current.offsetHeight * scaleFactor;

        ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight);

        // Trigger download
        const link = document.createElement("a");
        link.download = `product-${Date.now()}.png`;
        link.href = canvas.toDataURL("image/jpeg", 1.0);
        link.click();
      };
    };
  };

  // Document-level mouse event listeners for dragging
  useEffect(() => {
    if (dragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", () => setDragging(false));
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", () => setDragging(false));
    };
  }, [dragging]);

  return (
    <div className="image-editor">
      <div className="controls">
        {/* Show file upload if no image is provided */}
        {!imageSrc && (
          <div className="upload-section">
            <input type="file" onChange={handleImageUpload} accept="image/*" />
          </div>
        )}

        <div className="padding-control">
          <label>Padding: {padding}px</label>
          <input
            type="range"
            min="0"
            max="100"
            value={padding}
            onChange={(e) => setPadding(parseInt(e.target.value))}
          />
        </div>

        <button onClick={handleDownload} disabled={!imageSrc}>
          Download Image
        </button>
        {/* New buttons for redoing crop or uploading a new image */}
        <button onClick={onRedoCrop} disabled={!imageSrc}>
          Crop
        </button>
        <button onClick={onNewImage}>Upload New Image</button>
      </div>

      {imageSrc && (
        <div
          className="image-container"
          ref={containerRef}
          style={{ padding: `${padding}px`, position: "relative" }}
        >
          <img src={imageSrc} alt="Content" className="content-image" />
          <img
            src="/logo/logo.png"
            ref={logoRef}
            alt="Logo"
            className="logo"
            onMouseDown={handleMouseDown}
            style={{
              left: `${logoPosition.x}px`,
              top: `${logoPosition.y}px`,
              position: "absolute",
              cursor: "move",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageEditor;