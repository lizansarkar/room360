import { useEffect, useRef } from "react";
import PhotoSphereViewer from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";
import defaultImage from "../../assets/images/room360.jpg";

function PanoramaViewer({ panorama }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Destroy existing viewer if it exists
    if (viewerRef.current) {
      viewerRef.current.destroy();
      viewerRef.current = null;
    }

    const viewer = new PhotoSphereViewer.Viewer({
      container: containerRef.current,
      panorama: panorama || defaultImage,
      navbar: ["zoom", "fullscreen"],
      mousewheel: true,
      mousemove: true,
      touchmoveTwoFingers: false,
      defaultZoomLvl: 0,
      minFov: 30,
      maxFov: 90,
    });

    viewerRef.current = viewer;

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [panorama]);

  return (
    <div
      ref={containerRef}
      className="h-[calc(100dvh-7.5rem)] w-full sm:h-[calc(100dvh-8rem)]"
    />
  );
}

export default PanoramaViewer;
