import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const linkBase = 'text-sm px-3 py-2 rounded-lg hover:bg-slate-800/60 transition'
  const active = 'bg-slate-800 text-white'
  const inactive = 'text-slate-200'

  return (
    <header className="bg-slate-900 text-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-blue-500 flex items-center justify-center text-xs font-bold shadow">
            CT
          </div>
          <span className="font-semibold text-sm sm:text-base">CargoTrack</span>
        </div>
        <nav className="hidden sm:flex items-center gap-1">
          <NavLink
            to="/customer/dashboard"
            className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
          >
            Customer
          </NavLink>
          <NavLink
            to="/courier/dashboard"
            className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
          >
            Courier
          </NavLink>
          <NavLink
            to="/manager/dashboard"
            className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}
          >
            Manager
          </NavLink>
        </nav>
        <div className="sm:hidden text-xs text-slate-300">Prototype</div>
      </div>
    </header>
  )
}
