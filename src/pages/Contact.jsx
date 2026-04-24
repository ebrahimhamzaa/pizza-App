import React from 'react'
import pizzaLeft from "../assets/pizzaLeft.jpg"
export default function Contact() {
  return (
  
      <div className='grid grid-cols-1 md:grid-cols-2 min-h-dvh place-items-center   '>
          <img src={pizzaLeft} alt="Pizza" className=' object-cover ' />

          <form className=' flex flex-col gap-4 p-8 shadow-2xl rounded-lg w-full'>
            <h1 className='mb-10 text-3xl md:text-4xl lg:text-5xl text-center md:text-left  font-bold'>Contact Us</h1>
            <input className='focus:outline-none border-b border-[#121619]   h-8' type="text" placeholder="Name" />
            <input className='focus:outline-none border-b border-[#121619]  h-8' type="email" placeholder="Email" />
            <textarea className='focus:outline-none border-b border-[#121619]  h-24' placeholder="Message"></textarea>
            <button type="submit" className='bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600'>Send</button>
          </form>
      </div>
      

  )
}
