import { Link, useLocation } from "react-router-dom"
import { useState } from "react"

const Navbar = () => {
  const location = useLocation()
  const [open, setOpen] = useState(false)

  const linkStyle = (path: string) =>
    `transition duration-200 ${
      location.pathname === path
        ? "text-yellow-300 border-b border-yellow-300"
        : "text-white/80 hover:text-white"
    }`

  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">

        {/* LOGO */}
        <h1 className="text-2xl font-bold tracking-wide text-white">
          AIM<span className="text-pink-300">sisters</span>
        </h1>

        {/* DESKTOP NAV */}
        <ul className="hidden md:flex gap-8 text-sm font-medium">
          <li><Link to="/" className={linkStyle("/")}>Home</Link></li>
          <li><Link to="/content" className={linkStyle("/content")}>Content</Link></li>
          <li><Link to="/devotions" className={linkStyle("/devotions")}>Devotions</Link></li>
          <li><Link to="/news" className={linkStyle("/news")}>News</Link></li>
          <li><Link to="/shop" className={linkStyle("/shop")}>Shop</Link></li>
          <li><Link to="/contact" className={linkStyle("/contact")}>Contact</Link></li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl"
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-4 bg-black/40 backdrop-blur-md text-white">
          <Link onClick={() => setOpen(false)} to="/" className={linkStyle("/")}>Home</Link>
          <Link onClick={() => setOpen(false)} to="/content" className={linkStyle("/content")}>Content</Link>
          <Link onClick={() => setOpen(false)} to="/devotions" className={linkStyle("/devotions")}>Devotions</Link>
          <Link onClick={() => setOpen(false)} to="/news" className={linkStyle("/news")}>News</Link>
          <Link onClick={() => setOpen(false)} to="/shop" className={linkStyle("/shop")}>Shop</Link>
          <Link onClick={() => setOpen(false)} to="/contact" className={linkStyle("/contact")}>Contact</Link>
        </div>
      )}
    </nav>
  )
}

export default Navbar