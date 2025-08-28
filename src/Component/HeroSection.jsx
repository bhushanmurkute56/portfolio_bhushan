import React from 'react'
import coderpic from "./../assets/coder.avif";
import linkdeinimg from "./../assets/FooterImg/linkedin.png";
import peerlistimg from "./../assets/FooterImg/peerlist.jpeg";
import githubImg from "./../assets/FooterImg/github1.png";
import { Link } from "react-router"

function HeroSection() {
  return (
    <div className='flex relative'>
        <div className='mt-10'>
        <h1 className='text-3xl font-bold pt-30 text-left pl-70'>Hey, I am Bhushan Murkute</h1>
        <p className='text-left pt-6 text-lg font-semibold pl-45'>MERN Stack Developer crafting seamless, scalable, and high-performance</p>
        <p className='text-left text-lg font-semibold pl-59'> web applications with clean code and a user-first approach.</p>
        <button className='border-1 px-4 py-2 ml-110 mt-7 rounded-lg cursor-pointer'>Resume</button>
        </div>
        <div>
            <img src={coderpic} alt="" className='h-100 w-100 ml-50 mt-20 '/>
        </div>
        <div className='flex absolute bottom-17 left-105'>
          <Link to={"https://www.linkedin.com/in/bhushan-murkute-4a7392253/"} target='_blank'>
          <img src={linkdeinimg} alt="" className='h-10 w-10 mr-3'/>
          </Link>
          <Link to={"https://peerlist.io/bhushanmurkute"} target='_blank'>
          <img src={peerlistimg} alt="" className='h-10 w-10 mr-3'/>
          </Link>
          <Link to={"https://github.com/bhushanmurkute56"} target='_blank'>
          <img src={githubImg} alt="" className='h-10 w-10 mr-3'/>
          </Link>
        </div>
    </div>
  )
}

export default HeroSection;