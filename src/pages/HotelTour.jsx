import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { sceneList } from "../data/scenes";
import Viewer360 from "../components/viewer/Viewer360";
import ThumbnailNav from "../components/ThumbnailNav";
import Button from "../components/ui/Button";

export default function HotelTour() {
  const [currentSceneId, setCurrentSceneId] = useState("outside");

  useEffect(() => {
    document.title = "Hotel 360° Tour — Hotel360";
  }, []);

  const currentScene = useMemo(
    () =>
      sceneList.find((scene) => scene.id === currentSceneId) ?? sceneList[0],
    [currentSceneId],
  );

  const currentIndex = sceneList.findIndex(
    (scene) => scene.id === currentSceneId,
  );
  const isFinalScene = currentIndex === sceneList.length - 1;

  return (
    <section className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8">
        <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-base-200 bg-white/90 p-6 shadow-xl sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cyan-500">
              Hotel tour
            </p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl">
              Hotel 360° Virtual Journey
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              A premium step-by-step hotel experience from the exterior arrival
              to the final premium suite.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/rooms">
              <Button variant="outline" size="md">
                Back to Rooms
              </Button>
            </Link>
            <Button
              variant="primary"
              size="md"
              onClick={() => setCurrentSceneId("outside")}
            >
              Restart Tour
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-4xl bg-white p-5 shadow-xl border border-base-200">
            <Viewer360
              scene={currentScene}
              onHotspotClick={setCurrentSceneId}
            />
          </div>

          <div className="rounded-4xl border border-base-200 bg-white p-5 shadow-lg">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-500">
                  Step {currentIndex + 1} of {sceneList.length}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  {currentScene.title}
                </h2>
              </div>
              {isFinalScene ? (
                <div className="rounded-3xl bg-cyan-50 px-4 py-3 text-sm text-slate-700 ring-1 ring-cyan-100">
                  Premium suite reached. Tap any thumbnail to revisit a scene.
                </div>
              ) : (
                <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-700 ring-1 ring-slate-200">
                  Tap the blue hotspot or thumbnail to continue to the next
                  area.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-4xl border border-base-200 bg-white p-5 shadow-lg">
            <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Preview navigation
            </h3>
            <ThumbnailNav
              scenes={sceneList}
              currentSceneId={currentSceneId}
              onSelect={setCurrentSceneId}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
