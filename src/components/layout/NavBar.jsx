import React, { useState } from 'react'
import {Menu, X} from 'lucide-react'
const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className='flex mx-auto p-6 lg:px-8 justify-between w-full'>
        <div className='font-serif font-normal text-4xl text-amber-950'>ASEEL</div>

        <div className='hidden md:flex md:justify-around items-center mx-auto'>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Home</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Shop</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>About</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Contact</a>
        </div>
        <div className='flex flex-col items-center'>
        <button onClick={()=>setIsOpen(!isOpen)} className='md:hidden'>{isOpen?<X color='red' className="w-6 h-6"/>:<Menu className="w-6 h-6"/>}</button>
        {isOpen&&(<div className='md:hidden mt-5 space-yy-3 border-t border-slate-800 pt-3 flex flex-col absolute'>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Home</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Shop</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>About</a>
            <a className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>Contact</a>
        </div>)}
        </div>
        <div className='hidden md:block'>
            <button className='hidden md:block px-3 text-sm/6 text-amber-950 border border-amber-950 rounded-3xl hover:text-white hover:bg-amber-950 duration-300 ease-in-out'>Enquire on WhatsApp</button>
        </div>
    </nav>
  )
}

export default NavBar