import { useEffect } from "react";
import { Link } from "react-router";
import RoomCard from "../components/ui/RoomCard";
import { rooms, categories } from "../data/rooms";

export default function RoomsList() {
  useEffect(() => {
    document.title = "All Rooms — Hotel360";
  }, []);

  return (
    <section className="flex flex-1 flex-col px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">
          360° Room Gallery
        </h1>
        <p className="text-secondary">
          Explore our collection of immersive panoramic spaces
        </p>
      </div>

      {/* Category Quick Links */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
        <Link
          to="/rooms"
          className="badge badge-lg badge-primary gap-2 cursor-pointer hover:badge-primary/80 transition whitespace-nowrap"
        >
          ✓ All Rooms
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/category/${cat.id}`}
            className="badge badge-lg badge-outline gap-2 cursor-pointer hover:badge-primary transition whitespace-nowrap"
          >
            {cat.icon} {cat.label}
          </Link>
        ))}
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </section>
  );
}
