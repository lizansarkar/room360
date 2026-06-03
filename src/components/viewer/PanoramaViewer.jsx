import { useEffect, useRef } from "react";
import PhotoSphereViewer from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";
import room360Image from "../../assets/images/img1.jpeg";

function PanoramaViewer() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const viewer = new PhotoSphereViewer.Viewer({
      container: containerRef.current,
      panorama: room360Image,
      navbar: ["zoom", "fullscreen"],
      mousewheel: true,
      mousemove: true,
      touchmoveTwoFingers: false,
      defaultZoomLvl: 50,
      minFov: 30,
      maxFov: 90,
    });

    return () => {
      viewer.destroy();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100dvh-7.5rem)] w-full sm:h-[calc(100dvh-8rem)]"
    />
  );
}

export default PanoramaViewer;
