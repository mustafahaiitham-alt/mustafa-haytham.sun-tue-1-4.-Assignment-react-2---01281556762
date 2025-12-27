import React from 'react'
import sideimg from '../../assets/25224_294121_10150_image.jpg'

export default function Footer() {
  return<>
<div className='bg-white'>
  <div className='container mx-auto p-5'>

    <div className='flex justify-between items-center'>
      <div className='flex items-center gap-2'>
        <img src={sideimg} alt="logo" className='w-10 rounded-full'/>
        <h2 className='font-extrabold'>Recipe</h2>
      </div>

      <h2 className='font-extrabold text-blue-900'>Route</h2>
    </div>

    <hr className='my-6 border-gray-200' />
<p className='text-gray-500 text-center text-xs'>© 2025 Nagy Osama™. All Rights Reserved.</p>
  </div>
</div>

  </>
  
}
