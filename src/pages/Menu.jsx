import React from 'react'
import {MenuList} from '../helpers/MenuList'
import MenuItem from '../components/MenuItem'

export default function Menu() {
  return (
    <div className='px-4 md:px-6 lg:px-8 py-10 '>
        <h1 className='uppercase text-center text-2xl md:text-4xl text-[#121619] font-secondary'> our menu</h1>
        <div className='max-w-3xl mx-auto w-full mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 place-items-center'>
          {MenuList.map((item , index) => (
            <div key={index} className='rounded-lg shadow-lg w-full '>
              <MenuItem name = {item.name} image = {item.image} price = {item.price} />
            </div>

          ))}

        </div>

      
    </div>
  )
}
