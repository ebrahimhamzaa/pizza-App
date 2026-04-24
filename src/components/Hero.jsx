import React from 'react'
import BannerImage from  '../assets/pizza.jpeg'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <div 
    style = {{backgroundImage: `url(${BannerImage})`}}
    className='hero font-secondary hero-overlay px-4 sm:px-6 lg:px-8 md:justify-start  '>
      <div className=" flex flex-col gap-4 text-center md:text-left md:text-[#121619] max-md:text-white max-md:px-4 max-md:py-6 max-md:bg-[#121619] max-md:rounded-lg  ">
        <h1 className='text-3xl md:text-5xl  '>Pedro's Pizzeria</h1>
        <p className=' uppercase text-3xl  md:text-4xl '>pizza to fit any taste</p>
         <Link to="/menu" className='text-white md:bg-[#121619] max-md:bg-white max-md:text-[#121619] text-center mx-auto md:mx-0  w-30 py-2 rounded-lg
         md:hover:bg-[#07090a] 
         ' >
          ORDER 
         </Link>
      </div>
      
    </div>
  )
}
