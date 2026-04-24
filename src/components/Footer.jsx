import React from 'react'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Footer() {
  return (
    <div className='bg-black  py-3 text-white '>
      <div className='px-4 md:px-10 lg:px-15  flex flex-col items-center  md:flex-row md:justify-between  gap-2'>
        <h1 className=' text-sm font-secondary'>Copyright &copy; 2024 Pedro's Pizzeria. All rights reserved.</h1>
        <div className='flex items-center gap-2'>
         <FaInstagram className='cursor-pointer hover:text-gray-400 text-2xl' />
         <FaFacebookF className='cursor-pointer hover:text-gray-400 text-2xl' />
         <FaWhatsapp className='cursor-pointer hover:text-gray-400 text-2xl' />



        </div>
      </div>
      
    </div>
  )
}
