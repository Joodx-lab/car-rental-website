import { NavLink, Link } from 'react-router-dom'
import { Gauge, User, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'About Us', path: '/about' },
  ]

  return (
    <header
      className={`fixed top-4 left-1/2 z-50 h-12 -translate-x-1/2 rounded-full transition-all duration-300 ${
        isScrolled
          ? 'w-[90%] max-w-xl scale-95 border border-white/10 bg-zinc-900/60 backdrop-blur-xl'
          : 'w-[90%] max-w-xl bg-zinc-200'
      }`}
    >
      <div className="h-full px-4">
        <nav className="flex h-full items-center justify-between gap-4">
          <NavLink
            to="/"
            className="flex items-center gap-1.5 no-underline"
          >
            <Gauge
              size={22}
              className={isScrolled ? 'text-zinc-100' : 'text-zinc-700/60'}
            />

            <p
              className={`text-sm font-bold tracking-tight ${
                isScrolled ? 'text-zinc-100' : 'text-zinc-700/70'
              }`}
            >
              DriveWell<sup className="ml-0.5 text-[10px]">TM</sup>
            </p>
          </NavLink>

          <div className="hidden items-center gap-5 md:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={`text-sm font-medium no-underline transition-all duration-300 hover:-translate-y-0.5 ${
                  isScrolled
                    ? 'text-white hover:text-yellow-300'
                    : 'text-zinc-800 hover:text-zinc-950'
                }`}
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Link to="/rent">
              <button className="rounded-full bg-gradient-to-r from-zinc-700 to-zinc-950 px-4 py-2 text-xs font-bold text-white transition-all duration-200 hover:-translate-y-0.5">
                Rent Today
              </button>
            </Link>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-white">
              <User size={18} />
            </div>
          </div>

          <button
            className={`flex items-center justify-center md:hidden ${
              isScrolled ? 'text-white' : 'text-zinc-800'
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={40} className='${isScrolled? "text-zinc-200":"text-zinc-800"} mt-2' />}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default NavBar