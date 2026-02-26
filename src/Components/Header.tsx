import React from 'react'
import { AiFillTikTok } from 'react-icons/ai'
import { FaLinkedin, FaTwitter } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Header = () => {
  return (
    <header className='h-30 bg-black/30 flex justify-between p-5 items-center text-white  p-5 fixed top-0 left-0 right-0 '>
        <div>Fajo Tech</div>
        <div>
          <ul>
            <li className='flex gap-5'>
            <a href="/">Home</a>
            <a href="/About">About</a>
            <a href="/Services">Services</a></li>
          </ul>
        </div>
        <div>
            <div className='flex gap-4'>
                <FaLinkedin />
                <FaTwitter />
                <FaXTwitter />
                <AiFillTikTok />

            </div>
        </div>
    </header>
  )
}

export default Header