import { useEffect } from "react";
import { useParams, Link, Navigate } from "react-router";
import PanoramaViewer from "../components/viewer/PanoramaViewer";
import { getRoomById } from "../data/rooms";
import Button from "../components/ui/Button";

export default function RoomDetails() {
  const { id } = useParams();
  const room = getRoomById(id);

  useEffect(() => {
    if (room) {
      document.title = `${room.title} — Hotel360`;
    }
  }, [room]);

  // Redirect to rooms if room not found
  if (!room) {
    return <Navigate to="/rooms" replace />;
  }

  return (
    <div className="flex flex-1 flex-col min-h-0 w-full bg-white">
      {/* Viewer */}
      <div className="flex-1 min-h-0">
        <PanoramaViewer panorama={room.panorama} />
      </div>

      {/* Room Info Bar - Mobile & Desktop */}
      <div className="bg-white border-t border-base-200 p-4 sm:p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-secondary uppercase tracking-wider font-semibold mb-1">
              {room.category}
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-primary mb-1">
              {room.title}
            </h1>
            <p className="text-sm text-secondary">📍 {room.location}</p>
            <p className="text-sm text-gray-600 mt-2">{room.description}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4">
          <Link to={`/room/${room.id}/tour`} className="flex-1">
            <Button variant="primary" size="md" className="w-full">
              🎯 Start 360° Tour
            </Button>
          </Link>
        </div>
        <div className="flex gap-3 mt-3">
          <Link to="/rooms" className="flex-1">
            <Button variant="outline" size="md" className="w-full">
              ← Back
            </Button>
          </Link>
          <Link
            to={`/category/${room.category.toLowerCase()}`}
            className="flex-1"
          >
            <Button variant="secondary" size="md" className="w-full">
              More {room.category}s
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
