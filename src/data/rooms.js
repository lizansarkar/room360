// Room data structure - data-driven approach
export const rooms = [
  {
    id: 1,
    title: "Modern Living Room",
    location: "Downtown Apartment",
    category: "Flat",
    description: "Spacious modern living room with natural lighting",
    panorama: "/img1.jpeg",
    tourScenes: [
      {
        id: "lr-main",
        title: "Living Room - Main View",
        subtitle: "Open concept living area",
        image: "/img1.jpeg",
        hotspots: [
          { id: "to-lr-window", label: "Window View", target: "lr-window", top: "45%", left: "30%" },
          { id: "to-lr-kitchen", label: "Kitchen Area", target: "lr-kitchen", top: "50%", left: "70%" },
        ],
      },
      {
        id: "lr-window",
        title: "Living Room - Window",
        subtitle: "Floor-to-ceiling windows",
        image: "/img6.jpeg",
        hotspots: [
          { id: "to-lr-main-w", label: "Main View", target: "lr-main", top: "55%", left: "50%" },
        ],
      },
      {
        id: "lr-kitchen",
        title: "Kitchen Area",
        subtitle: "Modern open kitchen",
        image: "/img3.jpeg",
        hotspots: [
          { id: "to-lr-main-k", label: "Back to Living", target: "lr-main", top: "48%", left: "40%" },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Luxury Bedroom Suite",
    location: "5-Star Hotel",
    category: "Hotel",
    description: "Premium bedroom with panoramic city views",
    panorama: "/img2.jpeg",
    tourScenes: [
      {
        id: "br-main",
        title: "Bedroom - Main View",
        subtitle: "King-size luxury suite",
        image: "/img2.jpeg",
        hotspots: [
          { id: "to-br-bath", label: "Bathroom", target: "br-bath", top: "42%", left: "68%" },
          { id: "to-br-balcony", label: "Balcony", target: "br-balcony", top: "48%", left: "25%" },
        ],
      },
      {
        id: "br-bath",
        title: "En-Suite Bathroom",
        subtitle: "Marble finishes",
        image: "/img4.jpeg",
        hotspots: [
          { id: "to-br-main-b", label: "Back to Bedroom", target: "br-main", top: "52%", left: "45%" },
        ],
      },
      {
        id: "br-balcony",
        title: "Private Balcony",
        subtitle: "City skyline views",
        image: "/img5.jpeg",
        hotspots: [
          { id: "to-br-main-bal", label: "Back to Bedroom", target: "br-main", top: "50%", left: "55%" },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Studio Apartment",
    location: "City Center",
    category: "Flat",
    description: "Cozy studio with open floor plan",
    panorama: "/img3.jpeg",
    tourScenes: [
      {
        id: "st-main",
        title: "Studio - Main Space",
        subtitle: "Open floor plan",
        image: "/img3.jpeg",
        hotspots: [
          { id: "to-st-loft", label: "Loft Area", target: "st-loft", top: "38%", left: "55%" },
          { id: "to-st-entry", label: "Entryway", target: "st-entry", top: "55%", left: "20%" },
        ],
      },
      {
        id: "st-loft",
        title: "Loft Sleeping Area",
        subtitle: "Elevated bedroom space",
        image: "/img1.jpeg",
        hotspots: [
          { id: "to-st-main-l", label: "Down to Main", target: "st-main", top: "58%", left: "50%" },
        ],
      },
      {
        id: "st-entry",
        title: "Entryway & Storage",
        subtitle: "Built-in wardrobe",
        image: "/img6.jpeg",
        hotspots: [
          { id: "to-st-main-e", label: "To Main Space", target: "st-main", top: "50%", left: "60%" },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Hotel Restaurant",
    location: "5-Star Hotel",
    category: "Hotel",
    description: "Elegant dining space with modern ambiance",
    panorama: "/img4.jpeg",
    tourScenes: [
      {
        id: "rest-main",
        title: "Restaurant - Dining Hall",
        subtitle: "Main seating area",
        image: "/img4.jpeg",
        hotspots: [
          { id: "to-rest-bar", label: "Bar Counter", target: "rest-bar", top: "46%", left: "72%" },
          { id: "to-rest-patio", label: "Patio View", target: "rest-patio", top: "40%", left: "28%" },
        ],
      },
      {
        id: "rest-bar",
        title: "Bar & Lounge",
        subtitle: "Craft cocktails & wine",
        image: "/img2.jpeg",
        hotspots: [
          { id: "to-rest-main-b", label: "To Dining", target: "rest-main", top: "52%", left: "40%" },
        ],
      },
      {
        id: "rest-patio",
        title: "Outdoor Patio",
        subtitle: "Al fresco dining",
        image: "/img5.jpeg",
        hotspots: [
          { id: "to-rest-main-p", label: "To Indoor", target: "rest-main", top: "50%", left: "55%" },
        ],
      },
    ],
  },
  {
    id: 5,
    title: "Private Study",
    location: "Residential Building",
    category: "Room",
    description: "Quiet study room with workspace setup",
    panorama: "/img5.jpeg",
    tourScenes: [
      {
        id: "study-main",
        title: "Study - Workspace",
        subtitle: "Dedicated work area",
        image: "/img5.jpeg",
        hotspots: [
          { id: "to-study-shelf", label: "Library Wall", target: "study-shelf", top: "44%", left: "65%" },
          { id: "to-study-window", label: "Bay Window", target: "study-window", top: "48%", left: "22%" },
        ],
      },
      {
        id: "study-shelf",
        title: "Library Wall",
        subtitle: "Floor-to-ceiling shelves",
        image: "/img6.jpeg",
        hotspots: [
          { id: "to-study-main-sh", label: "Back to Desk", target: "study-main", top: "55%", left: "45%" },
        ],
      },
      {
        id: "study-window",
        title: "Bay Window Nook",
        subtitle: "Reading corner",
        image: "/img3.jpeg",
        hotspots: [
          { id: "to-study-main-w", label: "Back to Desk", target: "study-main", top: "50%", left: "58%" },
        ],
      },
    ],
  },
  {
    id: 6,
    title: "Penthouse Living",
    location: "Luxury Tower",
    category: "Flat",
    description: "Exclusive penthouse with floor-to-ceiling windows",
    panorama: "/img6.jpeg",
    tourScenes: [
      {
        id: "ph-main",
        title: "Penthouse - Grand Room",
        subtitle: "Panoramic living space",
        image: "/img6.jpeg",
        hotspots: [
          { id: "to-ph-terrace", label: "Rooftop Terrace", target: "ph-terrace", top: "42%", left: "30%" },
          { id: "to-ph-dining", label: "Formal Dining", target: "ph-dining", top: "48%", left: "72%" },
        ],
      },
      {
        id: "ph-terrace",
        title: "Rooftop Terrace",
        subtitle: "360° city panorama",
        image: "/img1.jpeg",
        hotspots: [
          { id: "to-ph-main-t", label: "Indoor Living", target: "ph-main", top: "55%", left: "50%" },
        ],
      },
      {
        id: "ph-dining",
        title: "Formal Dining Room",
        subtitle: "Seats 12 guests",
        image: "/img2.jpeg",
        hotspots: [
          { id: "to-ph-main-d", label: "Back to Living", target: "ph-main", top: "50%", left: "42%" },
        ],
      },
    ],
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

export const getRoomTourScenes = (id) => {
  const room = getRoomById(id);
  return room?.tourScenes || [];
};
