import { Link } from "react-router";
import Button from "../ui/Button";

export default function RoomCard({ room }) {
  return (
    <div className="card bg-white shadow-md hover:shadow-lg transition-shadow text-center">
      <div className="card-body p-4">
        <div className="mb-3">
          <p className="text-xs text-secondary uppercase tracking-wider font-semibold">
            {room.category}
          </p>
        </div>

        <h2 className="card-title text-lg font-bold line-clamp-2">
          {room.title}
        </h2>

        <p className="text-sm text-secondary mb-2">📍 {room.location}</p>
        <p className="text-sm text-gray-600 line-clamp-2">{room.description}</p>

        <div className="card-actions justify-end mt-4 gap-2">
          <Link to={`/room/${room.id}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              View 360°
            </Button>
          </Link>
          <Link to={`/room/${room.id}/tour`} className="flex-1">
            <Button variant="primary" size="sm" className="w-full">
              Tour 360°
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
