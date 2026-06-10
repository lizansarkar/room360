import { useEffect, useRef } from "react";
import PhotoSphereViewer from "photo-sphere-viewer";
import "photo-sphere-viewer/dist/photo-sphere-viewer.css";
import Hotspot from "../Hotspot";

export default function Viewer360({ scene, onHotspotClick }) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    if (viewerRef.current) {
      viewerRef.current.destroy();
      viewerRef.current = null;
    }

    const viewer = new PhotoSphereViewer.Viewer({
      container: containerRef.current,
      panorama: scene.image,
      navbar: ["zoom", "fullscreen"],
      mousewheel: true,
      mousemove: true,
      touchmoveTwoFingers: false,
      defaultZoomLvl: 0,
      minFov: 35,
      maxFov: 90,
    //   autorotateDelay: 3000,
    //   autorotateSpeed: "2rpm",
      loadingTxt: "Loading hotel scene...",
    });

    viewerRef.current = viewer;

    return () => {
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [scene.image]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-base-200 bg-slate-950 shadow-xl">
      <div ref={containerRef} className="h-[55vh] w-full sm:h-[68vh]" />
      <div className="pointer-events-none absolute inset-x-0 top-6 px-4 sm:px-8">
        <div className="rounded-3xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur-sm text-white shadow-lg">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/90">
            Hotel 360° tour
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold">{scene.title}</h2>
          <p className="text-sm text-slate-100/80 mt-1">{scene.subtitle}</p>
        </div>
      </div>

      {scene.hotspots.map((hotspot) => (
        <Hotspot
          key={hotspot.id}
          top={hotspot.top}
          left={hotspot.left}
          label={hotspot.label}
          onClick={() => onHotspotClick(hotspot.target)}
        />
      ))}
    </div>
  );
}
