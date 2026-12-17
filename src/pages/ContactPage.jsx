import React from 'react'
import NavBar from '../components/layout/NavBar'
import Footer from '../components/layout/Footer'
import { contactInformation } from '../components/constants'
import fabric from '../assets/fabric.PNG'
const ContactPage = () => {
  return (
    <div className='min-h-screen'>
        <NavBar/>
        <div className='mt-10 flex flex-col md:flex-row p-6 lg:px-8 justify-between sm:mt-40 gap-5 sm:gap-10'>
            <div className='md:max-w-1/2 flex flex-col gap-7'>
                <div >
                    <h2 className='font-serif font-semibold text-3xl text-gray-800'>{contactInformation[0].content}</h2>
                    <p className='text-gray-900 text-sm/8 mt-5'>{contactInformation[1].content}</p>
                </div>
                <div>
                    <h3 className='text-[12px] text-gray-700 font-semibold'>DIRECT CONTACT</h3>
                    <p className='text-gray-900 text-sm/8'>{contactInformation[2].content}</p>
                    <p className='text-gray-900 text-sm/8'>WhatsApp: {contactInformation[3].content}</p>
                </div>
                <div>
                    <h3 className='text-[12px] text-gray-700 font-semibold'>ATELIER HOURS</h3>
                    <div className='flex justify-between text-sm/8'>
                        <div>
                            <p>Weekdays</p>
                            <p>Weekends</p>
                        </div>
                        <div>
                            <p>{contactInformation[5].content}</p>
                            <p>{contactInformation[6].content}</p>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className='text-[12px] text-gray-700 font-semibold'>SOCIALS</h3>
                    <p className='text-gray-900 text-sm/8'>INSTAGRAM: {contactInformation[4].content}</p>
                </div>
                
            </div>
            <img src={fabric} alt="Fabric" className='rounded-2xl md:w-3/5 lg:w-1/2 '/>

           {/* <form className='bg-gray-100 border-gray-300 rounded-sm p-5'>
                <p>Send an Enquiry</p>
                <label htmlFor="fullname">FULL NAME</label>
                <input type="text" id='fullname' className='border-black bg-yellow-300'/>
            </form>  */}
        </div>
        <Footer/>
    </div>
  )
}

export default ContactPage