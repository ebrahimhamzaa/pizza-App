import React from 'react'

export default function MenuItem({ name, image, price }) {
    return (
        <div className='h-77 ' >
            <div style={{ backgroundImage: `url(${image})` }} className="w-full h-48 bg-cover bg-center rounded-lg" />
            <div className='p-4'>
                <h1 className='text-2xl font-secondary'>{name}</h1>
                <p className='mt-1 font-bold'>${price.toFixed(2)}</p>
            </div>
        </div>
    )
}
