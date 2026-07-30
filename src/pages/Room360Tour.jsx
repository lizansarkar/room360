import { useEffect, useMemo, useState, useCallback } from "react";
import { useParams, Link, Navigate } from "react-router";
import { getRoomById, getRoomTourScenes } from "../data/rooms";
import Viewer360 from "../components/viewer/Viewer360";
import ThumbnailNav from "../components/ThumbnailNav";
import Button from "../components/ui/Button";

export default function Room360Tour() {
  const { id } = useParams();
  const room = getRoomById(id);
  const scenes = getRoomTourScenes(id);

  useEffect(() => {
    if (room) {
      document.title = `${room.title} Tour — Hotel360`;
    }
  }, [room]);

  const [currentSceneId, setCurrentSceneId] = useState(scenes[0]?.id || "");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentScene = useMemo(
    () => scenes.find((s) => s.id === currentSceneId) || scenes[0],
    [currentSceneId, scenes],
  );

  const currentIndex = scenes.findIndex((s) => s.id === currentSceneId);

  const handleHotspotClick = useCallback(
    (targetId) => {
      setCurrentSceneId(targetId);
    },
    [],
  );

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  }, []);

  if (!room || scenes.length === 0) {
    return <Navigate to="/rooms" replace />;
  }

  return (
    <section
      className={`flex flex-col bg-slate-950 text-white ${
        isFullscreen ? "h-screen" : "min-h-screen"
      }`}
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between px-4 py-3 sm:px-8 bg-slate-900/80 backdrop-blur-sm border-b border-white/5">
        <div className="flex items-center gap-3">
          <Link to={`/room/${room.id}`}>
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
              ← Back
            </Button>
          </Link>
          <div className="hidden sm:block h-5 w-px bg-white/20" />
          <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
              360° Room Tour
            </p>
            <h1 className="text-sm font-semibold text-white">{room.title}</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 mr-2">
            {currentIndex + 1} / {scenes.length}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? "Exit Full" : "Fullscreen"}
          </Button>
        </div>
      </div>

      {/* Main Viewer */}
      <div className="flex-1 flex flex-col min-h-0 p-3 sm:p-6 gap-4">
        <div className="flex-1 min-h-0 rounded-3xl overflow-hidden">
          <Viewer360
            scene={currentScene}
            onHotspotClick={handleHotspotClick}
          />
        </div>

        {/* Scene Info & Progress */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between px-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-400">
              Scene {currentIndex + 1} of {scenes.length}
            </p>
            <h2 className="text-lg font-semibold text-white mt-1">
              {currentScene.title}
            </h2>
            <p className="text-sm text-slate-300">{currentScene.description}</p>
          </div>
          {currentScene.hotspots.length > 0 ? (
            <div className="rounded-2xl bg-white/5 px-4 py-2 text-xs text-slate-300 ring-1 ring-white/10">
              Tap a blue hotspot or thumbnail to navigate
            </div>
          ) : (
            <div className="rounded-2xl bg-cyan-500/10 px-4 py-2 text-xs text-cyan-300 ring-1 ring-cyan-500/20">
              Final scene — browse thumbnails to revisit
            </div>
          )}
        </div>

        {/* Thumbnail Navigation */}
        <div className="rounded-3xl bg-white/5 border border-white/10 p-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400 mb-3">
            Scene Navigation
          </h3>
          <ThumbnailNav
            scenes={scenes}
            currentSceneId={currentSceneId}
            onSelect={setCurrentSceneId}
          />
        </div>
      </div>
    </section>
  );
}
