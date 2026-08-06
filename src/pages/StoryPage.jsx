import React from 'react'
import NavBar from '../components/layout/NavBar'
import StoryHero from '../components/story/StoryHero'
import Origin from '../components/story/Origin'
import Philosophy from '../components/story/Philosophy'
import Footer from '../components/layout/Footer'
import AbayaBackview from '../assets/abayabackview.PNG'
import Fabric from '../assets/fabric.PNG'
import {Quote} from 'lucide-react'
import { motion, useScroll } from 'framer-motion'

const StoryPage = () => {
  const {scrollYProgress} = useScroll()
  return (
    <div>
        <NavBar/>
        <StoryHero/>
        <div className='p-6 sm:p-8 '><img src={AbayaBackview} alt="Abaya Backview" /></div>
        <div className='lg:flex justify-between py-15'>
            <Origin/>
            <img src={Fabric} alt="" className='p-6 lg:w-1/2 mr-6 sm:mr-8 rounded-2xl'/>
        </div>
        
        <Philosophy/>
        <div className='flex flex-col align-middle items-center gap-14 justify-around m-8 sm:m-12'>
            <Quote />
            <p className='w-1/2 text-3xl font-serif'>"ASEEL is not just what you wear; Lorem ipsum dolor, sit amet consectetur adipisicing elit. Necessitatibus, quos voluptas iure architectgis!"</p>
            <p className='text-gray-900 text-sm/8'>THE FOUNDER</p>
        </div>
        
        <Footer/>
       
    </div>
  )
}

export default StoryPage