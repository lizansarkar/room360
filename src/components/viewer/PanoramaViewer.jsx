import { useEffect, useRef, useState } from "react";
import PhotoSphereViewer from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";

function PanoramaViewer({ panorama }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!containerRef.current || !panorama) {
      setHasError(true);
      return;
    }

    setHasError(false);

    if (viewerRef.current) {
      viewerRef.current.destroy();
      viewerRef.current = null;
    }

    const viewer = new PhotoSphereViewer.Viewer({
      container: containerRef.current,
      panorama,
      navbar: ["zoom", "fullscreen"],
      mousewheel: true,
      mousemove: true,
      touchmoveTwoFingers: false,
      defaultZoomLvl: 0,
      minFov: 30,
      maxFov: 90,
      loadingTxt: "Loading panorama...",
    });

    viewerRef.current = viewer;

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [panorama]);

  if (!panorama || hasError) {
    return (
      <div className="h-[calc(100dvh-7.5rem)] w-full sm:h-[calc(100dvh-8rem)] flex items-center justify-center bg-slate-100 text-secondary">
        <p>Panorama not available</p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[calc(100dvh-7.5rem)] w-full sm:h-[calc(100dvh-8rem)]"
    />
  );
}

export default PanoramaViewer;
