import React from 'react'
import craftsmanship from '../../assets/craftsmanship.PNG'

const Philosophy = () => {
  return (
    <div className='bg-gray-200'>
        <div className='p-10 sm:px-14 sm:mr-5'>
            <p className='font-serif text-5xl'>Our Philosophy</p>
            <p className='text-sm/8 mt-6'>The pillars that define our approach to design and creation.</p>
        </div>
        <div className='flex flex-col lg:flex-row justify-between p-6 lg:px-8 '>
            <div className='bg-white p-10 sm:px-14 lg:mr-5 rounded mb-4 '>
                <p className='text-sm/8 text-gray-800 my-6'>01</p>
                <p className='text-3xl text-gray-800 my-6'>Uncompromising Craftsmanship</p>
                <p className='text-gray-800 my-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nesciunt. Sunt, veritatis laborum voluptas quidem ad eum dicta qui modi iure. Commodi quidem ipsam excepturi veniam dicta dignissimos rem. Maxime.</p>
                <img src={craftsmanship} alt="Craftsmanship" className='border rounded'/>
            </div>
            <div className='flex flex-col'>
                <div className='bg-white rounded p-10 sm:px-14 mb-2'>
                    <p className='text-sm/8 text-gray-800 my-6'>02</p>
                    <p className='text-3xl text-gray-800 my-6'>Simplicity</p>
                    <p className='text-gray-800 my-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nesciunt. Sunt, veritatis laborum voluptas quidem ad eum dicta qui modi iure. Commodi quidem ipsam excepturi veniam dicta dignissimos rem. Maxime.</p>
                </div>
                <div className='bg-[linear-gradient(to_bottom_right,#fff_50%,#ead2a8_50%)] rounded p-6 px-8 sm:px-14 sm:mt-2 mb-2 sm:mb-0'>
                    <p className='text-sm/8 text-gray-800 my-6'>03</p>
                    <p className='text-3xl text-gray-800 my-6'>Affordability</p>
                    <p className='text-gray-800 my-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta, nesciunt. Sunt, veritatis laborum voluptas quidem ad eum dicta qui modi iure. Commodi quidem ipsam excepturi veniam dicta dignissimos rem. Maxime.</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Philosophy