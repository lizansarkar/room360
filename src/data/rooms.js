// Room data structure - data-driven approach
export const rooms = [
  {
    id: 1,
    title: "Modern Living Room",
    location: "Downtown Apartment",
    category: "Flat",
    description: "Spacious modern living room with natural lighting",
    panorama: "/img1.jpeg",
  },
  {
    id: 2,
    title: "Luxury Bedroom Suite",
    location: "5-Star Hotel",
    category: "Hotel",
    description: "Premium bedroom with panoramic city views",
    panorama: "/img2.jpeg",
  },
  {
    id: 3,
    title: "Studio Apartment",
    location: "City Center",
    category: "Flat",
    description: "Cozy studio with open floor plan",
    panorama: "/img3.jpeg",
  },
  {
    id: 4,
    title: "Hotel Restaurant",
    location: "5-Star Hotel",
    category: "Hotel",
    description: "Elegant dining space with modern ambiance",
    panorama: "/img4.jpeg",
  },
  {
    id: 5,
    title: "Private Study",
    location: "Residential Building",
    category: "Room",
    description: "Quiet study room with workspace setup",
    panorama: "/img5.jpeg",
  },
  {
    id: 6,
    title: "Penthouse Living",
    location: "Luxury Tower",
    category: "Flat",
    description: "Exclusive penthouse with floor-to-ceiling windows",
    panorama: "/img6.jpeg",
  },
];

// Category list
export const categories = [
  { id: "flat", label: "Flat", icon: "🏠" },
  { id: "hotel", label: "Hotel", icon: "🏨" },
  { id: "room", label: "Room", icon: "🚪" },
];

// Helper functions
export const getRoomById = (id) => {
  return rooms.find((room) => room.id === parseInt(id));
};

export const getRoomsByCategory = (category) => {
  if (!category) return rooms;
  return rooms.filter(
    (room) => room.category.toLowerCase() === category.toLowerCase(),
  );
};

export const getCategoryLabel = (id) => {
  return categories.find((cat) => cat.id === id.toLowerCase())?.label || id;
};
