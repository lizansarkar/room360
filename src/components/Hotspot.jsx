export default function Hotspot({ top, left, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{ top, left }}
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/40" />
      <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/95 shadow-lg ring-2 ring-cyan-300/80">
        <span className="h-4 w-4 rounded-full bg-white" />
      </span>
      <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/90 px-3 py-1 text-xs font-medium text-white shadow-sm">
        {label}
      </span>
    </button>
  );
}
