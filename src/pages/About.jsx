import React from 'react'
import multiplePizzas from '../assets/multiplePizzas.jpeg'
import makingpizza from '../assets/makingpizza.jpeg'

export default function About() {
  return (
    <div 
   
    >

      <img src={multiplePizzas} alt="multiplePizzas"
      className='w-full h-[50vh] md:h-[80vh] object-cover object-center md:object-right'
      
      />
      <div className='py-8 px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-6 md:gap-0  md:justify-between md:flex-row   md:items-center  '>
        <img src={makingpizza} alt="makingpizza" className='w-40 h-60 ' />
        <div className='text-center'>
           <h1 className='text-3xl md:text-5xl  font-secondary'>ABOUT US</h1>
           <p className='max-w-xl mt-3 leading-relaxed text-gray-600 '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Soluta sed ipsum placeat cumque fugiat culpa aut ullam est! Placeat tempora veniam porro nostrum recusandae reprehenderit amet possimus officia suscipit? Excepturi fugiat voluptate adipisci impedit repellendus porro reprehenderit libero enim nemo?</p>
        </div>
       

      </div>

      
    </div>
  )
}
