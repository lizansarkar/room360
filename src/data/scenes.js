import outsideImg from "../assets/scenes/outside.jpg";
import lobbyImg from "../assets/scenes/lobby.jpg";
import room1Img from "../assets/scenes/room1.jpg";
import room2Img from "../assets/scenes/room2.jpg";

export const sceneList = [
  {
    id: "outside",
    title: "Hotel Exterior",
    subtitle: "Grand arrival plaza",
    description:
      "Begin your hotel journey at the elegant exterior entrance with warm evening lighting.",
    image: outsideImg,
    thumbnail: outsideImg,
    hotspots: [
      {
        id: "to-lobby",
        label: "Enter Lobby",
        target: "lobby",
        top: "54%",
        left: "62%",
        preview: "Lobby",
      },
    ],
  },
  {
    id: "lobby",
    title: "Hotel Lobby",
    subtitle: "Warm lobby welcome",
    description:
      "Step into the hotel lobby with premium finishes and a calming hospitality atmosphere.",
    image: lobbyImg,
    thumbnail: lobbyImg,
    hotspots: [
      {
        id: "to-room1",
        label: "Deluxe Room",
        target: "room1",
        top: "48%",
        left: "50%",
        preview: "Deluxe Room",
      },
    ],
  },
  {
    id: "room1",
    title: "Deluxe Room",
    subtitle: "Luxury guest suite",
    description:
      "Enjoy a quiet deluxe guest room designed for rest, with premium hotel styling.",
    image: room1Img,
    thumbnail: room1Img,
    hotspots: [
      {
        id: "to-room2",
        label: "Premium Room",
        target: "room2",
        top: "52%",
        left: "55%",
        preview: "Premium Room",
      },
    ],
  },
  {
    id: "room2",
    title: "Premium Suite",
    subtitle: "Final room experience",
    description:
      "Discover the premium suite with elegant lighting and a calm atmosphere for guests.",
    image: room2Img,
    thumbnail: room2Img,
    hotspots: [],
  },
];

export const scenesById = sceneList.reduce((acc, scene) => {
  acc[scene.id] = scene;
  return acc;
}, {});
