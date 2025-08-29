import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className='bg-slate-800 p-4'>
      <div className="myconatiner flex justify-between items-center">
        <div className='logo font-bold text-2xl text-white'>
          <span className='text-green-300'>&lt;</span>
          Pass
          <span className='text-green-300'>OP</span>
          <span className='text-green-300'>/&gt;</span>
        </div>

        {/* Mobile menu button */}
        <button
          className='md:hidden text-white hover:text-green-300'
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop menu */}
        <ul className='hidden md:flex gap-10 text-white'>
          <li>
            <Link to="/" className='hover:font-medium hover:text-green-300 transition-colors'>Home</Link>
          </li>
          <li>
            <Link to="/about" className='hover:font-medium hover:text-green-300 transition-colors'>About</Link>
          </li>
          <li>
            <Link to="/contact" className='hover:font-medium hover:text-green-300 transition-colors'>Contact</Link>
          </li>
        </ul>

        {/* Mobile menu */}
        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden absolute top-16 left-0 right-0 bg-slate-800 shadow-lg`}>
          <ul className='flex flex-col text-white py-4'>
            <li className='px-4 py-2'>
              <Link to="/" className='hover:text-green-300 transition-colors block' onClick={toggleMenu}>Home</Link>
            </li>
            <li className='px-4 py-2'>
              <Link to="/about" className='hover:text-green-300 transition-colors block' onClick={toggleMenu}>About</Link>
            </li>
            <li className='px-4 py-2'>
              <Link to="/contact" className='hover:text-green-300 transition-colors block' onClick={toggleMenu}>Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
