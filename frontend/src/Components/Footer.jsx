import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:max-10'>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm '>
            <div>
                <img className='mb-5 w-40' src={assets.logo}alt=''>
                </img>
                <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Culpa voluptatem libero ipsum fuga, illo enim quos debitis nemo autem repudiandae quibusdam perspiciatis quam cum iure doloremque aspernatur sed magni at explicabo blanditiis temporibus deserunt aliquid, ab tenetur? Reprehenderit, eligendi fugiat!</p>
            </div>
           
            <div>
                <p className='text-xl font-medium mb-5'> COMPANY</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li >Home</li>
                    <li>About us</li>
                    <li>Contact Us</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            <div>
                <p className='text-xl font-medium mb-5'>Get In Touch</p>
                <ul className='flex flex-col gap-2 text-gray-600'>
                    <li>+28 23410456</li>
                    <li> abc@emaple.com</li>
                </ul>
            </div>
        </div>


        <div>
            <hr></hr>
            <p className='py-5 text-sm text-center'>Copyright 2024@ Prescripto All Rights Reserved</p>
        </div>
    </div>
  )
}

export default Footer