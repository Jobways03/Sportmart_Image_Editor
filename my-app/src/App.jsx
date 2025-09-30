import { useState } from "react";
import ImageEditor from "./components/ImageEditor";
import ImageCropper from "./components/ImageCropper";
import "./App.css"

function App() {
  // imageData now holds both original and cropped images
  const [imageData, setImageData] = useState({ original: null, cropped: null });
  const [step, setStep] = useState("crop");

  const handleCroppedImage = (data) => {
    // data is an object: { original, cropped }
    setImageData(data);
    setStep("edit");
  };

  const handleRedoCrop = () => {
    // Return to cropping using the original image
    setStep("crop");
  };

  const handleNewImage = () => {
    // Clear out the current image data to allow a fresh upload
    setImageData({ original: null, cropped: null });
    setStep("crop");
  };

  return (
    <div>
      {step === "crop" && (
        <ImageCropper
          onCropDone={handleCroppedImage}
          initialImage={imageData.original}
        />
      )}
      {step === "edit" && (
        <ImageEditor
          imageSrc={imageData.cropped}
          onRedoCrop={handleRedoCrop}
          onNewImage={handleNewImage}
        />
      )}
    </div>
  );
}

export default App;