import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import pizzaLogo from '../assets/pizzaLogo.png'
import { FaBars, FaTimes } from 'react-icons/fa'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className='bg-black/80 text-white py-2 fixed  w-full z-10 top-0 left-0'>
            <div className='flex items-center justify-between max-w-5xl mx-auto px-4 sm:px-6 lg:px-8'>
                <img
                    className='w-15 md:w-18'
                    src={pizzaLogo} alt="Logo" />
                {/* Desktop */}
                <ul className='hidden md:flex items-center  gap-8 ' >
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/menu">Menu</Link>
                    </li>
                    <li>
                        <Link to="/about">About</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact</Link>
                    </li>
                </ul>
                {/* Burger button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className=' md:hidden cursor-pointer text-2xl '>
                    <FaBars />

                </button>

                {/* Navmobile */}
                <div className={`h-full top-0 right-0 w-64 bg-black fixed transform 
                    ${isOpen ? 'translate-x-0' : 'translate-x-full '} transition-transform duration-300  md:hidden
                    `}>
                         {/* Close button  */}

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className=' text-2xl absolute top-4 right-3  cursor-pointer'
                    >
                        <FaTimes />
                    </button>
                    <ul className='flex flex-col items-center py-10 gap-5 ' >

                        <li>
                            <Link onClick={() => setIsOpen(!isOpen)} to="/">Home</Link>
                        </li>
                        <li>
                            <Link onClick={() => setIsOpen(!isOpen)} to="/menu">Menu</Link>
                        </li>
                        <li>
                            <Link onClick={() => setIsOpen(!isOpen)} to="/about">About</Link>
                        </li>
                        <li>
                            <Link onClick={() => setIsOpen(!isOpen)} to="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>
            </div>

        </nav>
    )
}
