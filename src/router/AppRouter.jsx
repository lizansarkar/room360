import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Outlet,
  createRoutesFromElements,
} from "react-router";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Home from "../pages/Home";
import NotFound from "../pages/NotFound";
import RoomDetails from "../pages/RoomDetails";
import RoomsList from "../pages/RoomsList";
import CategoryView from "../pages/CategoryView";
import Room360Tour from "../pages/Room360Tour";
import HotelTour from "../pages/HotelTour";

function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-base-100">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<RootLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/rooms" element={<RoomsList />} />
      <Route path="/category/:type" element={<CategoryView />} />
      <Route path="/room/:id" element={<RoomDetails />} />
      <Route path="/room/:id/tour" element={<Room360Tour />} />
      <Route path="/tour" element={<HotelTour />} />
      <Route path="/category/hotel" element={<HotelTour />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
