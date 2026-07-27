# Room360

A 360° panoramic room and hotel virtual tour application built with React and Vite. Explore immersive spaces with interactive hotspots, category-based browsing, and a full hotel tour experience.

## Features

- 360° panoramic viewing powered by Photo Sphere Viewer
- Interactive hotspot navigation between scenes
- Multi-scene room tours with thumbnail navigation
- Full-screen immersive mode
- Category-based room browsing (Flat, Hotel, Room)
- Hotel walkthrough tour (Exterior → Lobby → Deluxe → Premium Suite)
- Responsive design for mobile, tablet, and desktop
- Data-driven architecture — easy to add new rooms and scenes

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 8 | Build tool |
| React Router 7 | Client-side routing |
| Tailwind CSS 4 | Utility-first styling |
| DaisyUI 5 | Component library |
| Photo Sphere Viewer 4 | 360° panoramic rendering |
| GSAP | Animation |
| Swiper | Carousel/slider |

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/room360.git
cd room360
npm install
```

### Development

```bash
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
room360/
├── public/                     # Static assets
├── src/
│   ├── assets/
│   │   ├── images/             # Room panorama images
│   │   └── scenes/             # Hotel tour scene images
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx      # Top navigation bar
│   │   │   └── Footer.jsx      # Site footer
│   │   ├── ui/
│   │   │   ├── Button.jsx      # Reusable button component
│   │   │   ├── RoomCard.jsx    # Room preview card
│   │   │   └── Loader.jsx      # Loading spinner
│   │   ├── viewer/
│   │   │   ├── Viewer360.jsx   # 360° viewer with hotspots
│   │   │   └── PanoramaViewer.jsx  # Single panorama viewer
│   │   ├── Hotspot.jsx         # Interactive hotspot marker
│   │   └── ThumbnailNav.jsx    # Scene thumbnail navigation
│   ├── data/
│   │   ├── rooms.js            # Room data and helper functions
│   │   └── scenes.js           # Hotel tour scene data
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── RoomsList.jsx       # All rooms gallery
│   │   ├── CategoryView.jsx    # Filtered rooms by category
│   │   ├── RoomDetails.jsx     # Single room with panorama
│   │   ├── Room360Tour.jsx     # Multi-scene room tour
│   │   ├── HotelTour.jsx       # Full hotel walkthrough
│   │   └── NotFound.jsx        # 404 page
│   ├── router/
│   │   └── AppRouter.jsx       # Route definitions and layout
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles and theme
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## Routes

| Path | Description |
|---|---|
| `/` | Home page with hero section and category preview |
| `/rooms` | Gallery of all spaces |
| `/category/:type` | Filtered view by category (flat, hotel, room) |
| `/room/:id` | Single room 360° panoramic viewer |
| `/room/:id/tour` | Multi-scene interactive room tour |
| `/tour` | Full hotel walkthrough tour |

## Room Data

Each room in `src/data/rooms.js` includes:

```js
{
  id: 1,
  title: "Modern Living Room",
  location: "Downtown Apartment",
  category: "Flat",           // Flat | Hotel | Room
  description: "...",
  panorama: "/img1.jpeg",
  tourScenes: [               // Optional multi-scene tour
    {
      id: "lr-main",
      title: "Living Room - Main View",
      subtitle: "Open concept living area",
      image: "/img1.jpeg",
      hotspots: [
        { id: "to-lr-window", label: "Window View", target: "lr-window", top: "45%", left: "30%" }
      ]
    }
  ]
}
```

### Adding a Room

Add an object to the `rooms` array in `src/data/rooms.js` following the structure above. The `tourScenes` array is optional — rooms without it will still display in the gallery.

## License

MIT
