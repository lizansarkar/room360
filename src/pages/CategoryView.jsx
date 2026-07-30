import { useEffect } from "react";
import { Link, useParams, Navigate } from "react-router";
import RoomCard from "../components/ui/RoomCard";
import {
  getRoomsByCategory,
  getCategoryLabel,
  categories,
} from "../data/rooms";

export default function CategoryView() {
  const { type } = useParams();

  const rooms = getRoomsByCategory(type);
  const categoryLabel = getCategoryLabel(type);

  useEffect(() => {
    if (categoryLabel) {
      document.title = `${categoryLabel} Spaces — Hotel360`;
    }
  }, [categoryLabel]);

  // Check if category exists
  const validCategory = categories.some(
    (cat) => cat.id === type?.toLowerCase(),
  );
  if (!validCategory) {
    return <Navigate to="/rooms" replace />;
  }

  return (
    <section className="flex flex-1 flex-col px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link to="/rooms" className="link link-primary text-sm mb-4 block">
          ← Back to all rooms
        </Link>
        <h1 className="text-3xl font-bold text-primary mb-2">
          {categoryLabel} Spaces
        </h1>
        <p className="text-secondary">
          {rooms.length} {rooms.length === 1 ? "space" : "spaces"} available
        </p>
      </div>

      {/* Category Navigation */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className={`badge badge-lg gap-2 cursor-pointer whitespace-nowrap transition ${
              cat.id === type
                ? "badge-primary"
                : "badge-outline hover:badge-primary"
            }`}
          >
            {cat.icon} {cat.label}
          </Link>
        ))}
      </div>

      {/* Rooms Grid */}
      {rooms.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
          {rooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      ) : (
        <div className="flex items-center justify-center py-16">
          <div className="text-center">
            <p className="text-lg text-secondary mb-4">
              No spaces found in this category
            </p>
            <Link to="/rooms" className="link link-primary">
              Browse all rooms
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
