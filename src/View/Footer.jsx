import React from 'react'
import linkdeinimg from "./../assets/FooterImg/linkedin.png";
import peerlistimg from "./../assets/FooterImg/peerlist.jpeg";
import githubImg from "./../assets/FooterImg/github1.png";
import { Link } from 'react-router';

function Footer() {
  return (
    <>
    <div className='bg-green-500 h-35 w-full mt-10 border-t-1 border-black'>
        <p className='text-center pt-7'>I Love Making Friends, if You would like to i would love to connect with you!</p>
        <div className='flex justify-center items-start mt-4'>
            <Link to={"https://www.linkedin.com/in/bhushan-murkute-4a7392253/"} target='_blank'>
            <img src={linkdeinimg} alt="" className='h-8 w-8 m-1 mr-2'/>
            </Link>

            <Link to={"https://peerlist.io/bhushanmurkute"} target='_blank'>
            <img src={peerlistimg} alt="" className='h-8 w-8 m-1 mr-2'/>
            </Link>
 
            <Link to={"https://github.com/bhushanmurkute56"} target='_blank'>
            <img src={githubImg} alt="" className='h-8 w-8 m-1 mr-2'/>
            </Link>
        </div>
    </div>
    </>
  )
}

export default Footer;