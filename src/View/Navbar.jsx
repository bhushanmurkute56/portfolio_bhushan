import React from 'react'

function Navbar() {
  return (
    <div className='h-20 w-full bg-green-400 flex text-xl border-b-2 items-center relative'>
        <div className='pl-5'>
            Bhushan Murkute
        </div>
        <div className='absolute right-0 flex justify-between'>
            <h2 className='px-3 cursor-pointer'>Home</h2>
            <h2 className='px-3 cursor-pointer'>About</h2>
            <h2 className='px-3 cursor-pointer'>Projects</h2>
            <h2 className='px-3 cursor-pointer pr-10'>Contact</h2>
        </div>
    </div>
  )
}

export default Navbar;