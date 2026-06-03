import { Link, NavLink } from 'react-router'

function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-primary text-primary-content'
        : 'text-secondary hover:bg-base-200'
    }`

  return (
    <header className="navbar bg-base-100 border-b border-base-200 px-4 sm:px-6">
      <div className="flex-1">
        <Link to="/" className="text-lg font-semibold text-primary">
          Room360
        </Link>
      </div>
      <nav className="flex-none">
        <ul className="flex items-center gap-1 sm:gap-2">
          <li>
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/room/1" className={linkClass}>
              360 Room
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
