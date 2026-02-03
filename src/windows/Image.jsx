import { useRef } from "react";
import WindowWrapper from "#hoc/WindowWrapper";
import { WindowControls } from "#components";
import useWindowStore from "#store/Window";

const Image = () => {
  const { windows } = useWindowStore();
  const data = windows.imgfile?.data;
  const imgRef = useRef(null);

  if (!data) return null;

  const { name, imageUrl } = data;
  
  // Check if the file name includes "certificate"
  const isCertificate = name?.toLowerCase().includes("certificate");

  const handleMouseMove = (e) => {
    if (!isCertificate || !imgRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    imgRef.current.style.transformOrigin = `${x}% ${y}%`;
    imgRef.current.style.transform = "scale(2.5)";
  };

  const handleMouseLeave = () => {
    if (imgRef.current) {
      imgRef.current.style.transform = "scale(1)";
    }
  };

  return (
    <>
      <div data-hide-cursor="true" id="window-header">
        <WindowControls target="imgfile" />
        <h2>{name}</h2>
      </div>

      <div data-hide-cursor="true" className="p-5 bg-white">
        {imageUrl ? (
          <div 
            className={`w-full overflow-hidden rounded ${isCertificate ? 'cursor-crosshair' : ''}`}
            onMouseMove={isCertificate ? handleMouseMove : null}
            onMouseLeave={isCertificate ? handleMouseLeave : null}
          >
            <img
              ref={imgRef}
              src={imageUrl}
              alt={name}
              className="w-full h-auto max-h-[70vh] object-contain rounded"
              style={isCertificate ? { 
                display: 'block',
                pointerEvents: 'none', 
                transition: 'transform 0.2s ease-out',
                willChange: 'transform' 
              } : {}}
            />
          </div>
        ) : null}
      </div>
    </>
  );
};

const ImageWindow = WindowWrapper(Image, "imgfile");
export default ImageWindow;