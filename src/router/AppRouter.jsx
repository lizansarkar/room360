import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import RoomDetails from "../pages/RoomDetails";
import RoomsList from "../pages/RoomsList";
import CategoryView from "../pages/CategoryView";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-base-100">
        <Navbar />
        <main className="flex flex-1 flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/rooms" element={<RoomsList />} />
            <Route path="/category/:type" element={<CategoryView />} />
            <Route path="/room/:id" element={<RoomDetails />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
