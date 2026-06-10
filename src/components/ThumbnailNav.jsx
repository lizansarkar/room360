export default function ThumbnailNav({ scenes, currentSceneId, onSelect }) {
  return (
    <div className="w-full overflow-x-auto px-4 sm:px-8 py-4">
      <div className="flex gap-4 items-center">
        {scenes.map((scene) => (
          <button
            key={scene.id}
            type="button"
            onClick={() => onSelect(scene.id)}
            className={`group flex-shrink-0 min-w-[10rem] rounded-3xl border px-2 py-2 text-left transition-all duration-300 ${
              scene.id === currentSceneId
                ? "border-cyan-400 bg-cyan-50 shadow-lg"
                : "border-base-200 bg-white hover:border-cyan-300 hover:bg-cyan-50/40"
            }`}
          >
            <img
              src={scene.thumbnail}
              alt={scene.title}
              className="h-20 w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="mt-2 text-sm font-semibold text-slate-900">
              {scene.title}
            </div>
            <div className="text-xs text-slate-500">{scene.subtitle}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
