import React from 'react'

const Footer = () => {
  return (
    <div className='flex flex-col justify-around bg-gray-200 lg:py-8'>
        <div className='flex flex-col sm:flex-row justify-between p-6 lg:px-8 text-sm/8 text-gray-800'>
            <div className='flex flex-col'>
                <p className='font-serif font-bold'>ASEEL</p>
                <p>For HER, who knows why she covers</p>
            </div>
            <div className='flex flex-col'>
                <p className='font-bold'>QUICK LINKS</p>
                <p>Home</p>
                <p>Shop</p>
                <p>About</p>
            </div>
            <div className='flex flex-col items-start'>
                <p className='font-bold'>CONTACT</p>
                <p>Email: </p>
                <p>WhatsApp: </p>
                <p>Instagram: </p>
            </div>
            <div className='flex flex-col items-start'>
                <p className='font-bold'>FOLLOW US</p>
                <p>INSTAGRAM</p>
            </div>

        
        </div>
        <hr className='m-6 lg:m-8 w-100% text-gray-500'/>
        <div className='flex flex-col sm:flex-row justify-between px-6 lg:px-8'>
            <div className='text-sm/8 text-gray-900 mx-auto sm:mx-0'>2026 ASEEL. All Rights Reserved.</div>
            <div className='flex mx-auto sm:mx-0 sm:justify-between '>
                <a className='text-sm/8 text-gray-900 mr-3.5'>Privacy Policy</a>
                <a className='text-sm/8 text-gray-900'>Terms of Service</a>
            </div>
        </div>
    </div>
  )
}

export default Footer