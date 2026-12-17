import React, { useState } from 'react'
import {Link} from "react-router-dom"
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import {Menu, X} from 'lucide-react'

import { navLinks } from '../constants';


const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <nav className='flex mx-auto p-6 lg:px-8 justify-between items-center w-full fixed z-100 top-0 left-0 right-0 bg-linear-to-b from-white to-transparent h-20'>
        <div className='font-serif font-normal text-4xl text-amber-950'>ASEEL</div>

        <ul className='hidden md:flex md:justify-around bg-transparent items-center mx-auto backdrop-blur-xl border border-black/10 shadow-lg rounded-full'
        >{navLinks.map((link)=>(
          <li key={link.id} className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'><Link to={link.path}>{link.title}</Link></li>
        ))} 
        </ul>

        {/* Mobile Hamburger */}
        <div className='flex flex-col items-center'>
          <button onClick={()=>setIsOpen(!isOpen)} className='md:hidden'>
            {isOpen?<X color='red' className="w-6 h-6"/>:<Menu className="w-6 h-6"/>}
          </button>
          {isOpen&&(<ul className='md:hidden mt-5 space-yy-3 border-t border-slate-800 pt-3 flex flex-col absolute'>
            {navLinks.map((link)=>(
              <li key={link.id} className='text-sm/6 mx-3.5 hover:font-bold hover:mx-3 duration-300 ease-in-out'>
                <Link to={link.path}>{link.title}</Link>
              </li>
            ))}
              
          </ul>)}
        </div>
        <div className='hidden md:block'>
            <a href="https://wa.me/2348088560328"><button className='hidden md:block px-3 text-sm/6 text-amber-950 border border-amber-950 rounded-3xl hover:text-white hover:bg-amber-950 duration-300 ease-in-out'>Enquire on WhatsApp</button></a>
        </div>
    </nav>
  )
}

export default NavBar