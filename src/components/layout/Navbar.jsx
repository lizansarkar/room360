import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-content"
        : "text-secondary hover:bg-base-200"
    }`;

  return (
    <header className="navbar bg-base-100 border-b border-base-200 px-4 sm:px-6">
      <div className="flex-1">
        <Link
          to="/"
          className="text-lg font-semibold text-primary hover:opacity-75 transition"
        >
          🏠 Room360
        </Link>
      </div>
      <nav className="flex-none">
        <ul className="flex items-center gap-1 sm:gap-2">
          <li className="hidden sm:block">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/rooms" className={linkClass}>
              Rooms
            </NavLink>
          </li>
          <li className="hidden sm:block">
            <NavLink to="/category/flat" className={linkClass}>
              Flats
            </NavLink>
          </li>
          <li className="hidden sm:block">
            <NavLink to="/category/hotel" className={linkClass}>
              Hotels
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
