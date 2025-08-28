import React from 'react'
import htmlImg from "./../assets/SkillsImg/html-5 (1).png";
import cssImg from "./../assets/SkillsImg/css-3 (1).png";
import jsImg from "./../assets/SkillsImg/js (1).png";
import tailwindImg from "./../assets/SkillsImg/tailwind-new.png";
import reactImg from "./../assets/SkillsImg/reactjsimg.png";
import expressImg from "./../assets/SkillsImg/expressjsimg.jpeg";
import mongoImg from "./../assets/SkillsImg/mongo-new.png";
import nodeImg from "./../assets/SkillsImg/nodejsimg.webp";
import cImg from "./../assets/SkillsImg/Cimg.png";
import cplusImg from './../assets/SkillsImg/cplusimg.png';
import gitImg from "./../assets/SkillsImg/git.png";
import gitHubImg from "./../assets/SkillsImg/github1.png";
import postmanIng from './../assets/SkillsImg/postman.png';

function Skills() {
  return (
    <div className='bg-gray-100 flex pb-10'>
            <div className='h-[610px] w-[600px] border-1 ml-20 rounded-lg shadow-2xl'>
                <p className='font-bold text-xl pt-3 text-center'>GET TO KNOW ME!</p>
                <p className='h-auto w-fit border-1 mx-auto px-15 py-1 mt-4 rounded-lg'>EDUCATION</p>
                <p className='pl-10 pt-4'>B.Tech in Computer Technology</p>
                <p className='pl-18 pt-1'>Priyadarshini college of Engineering, Nagpur.</p>
                <p className='pl-18'>December 2021 to June 2025.</p>
                <p className='pl-10 pt-4'>HSC Examinations</p>
                <p className='pl-18 pt-1'>Kamla Nehru College, Nagpur.</p>
                <p className='pl-18'>August 2019 to June 2021</p>
                <p className='pl-18'>Percentage : 87%</p>
                <p className='h-auto w-fit border-1 mx-auto px-18 py-1 mt-5 rounded-lg'>MORE</p>
                <p className='px-5 py-2'>I'm an engineer passionate about coding. Always ready to try hands-on new and emerging technologies.</p>
                <p className='px-5 py-2'>I have a strong foundation in MERN Stack and I am skilled in creating interactive and visually appealing websites.</p>
                <p className='px-5 py-2'>I'm open to Job opportunities where I can contribute, learn and grow. If you have a good opportunity that matches my skills and experience then don't hesitate to contact me.</p>
                <button className='border-1 mx-auto block px-2 py-1 rounded-md cursor-pointer'>Contact Me</button>
            </div>
            <div className='h-[710px] w-[600px] border-1 ml-20 rounded-lg shadow-2xl'>
                <p className='font-bold text-xl pt-3 text-center'>MY SKILLS!</p>

                <div className='mt-5'>
                <p className='border-1 block h-auto w-fit mx-auto px-5 py-1 rounded-md'>Web Development</p>
                </div>

                <div className='flex justify-around mt-9'>

                <div>
                <img src={htmlImg} alt="" className='h-15 w-15 cursor-pointer'/>
                <p className='ml-2 cursor-pointer'>HTML</p>
                </div>

                <div>
                <img src={cssImg} alt="" className='h-15 w-15 cursor-pointer'/>
                <p className='ml-4 cursor-pointer'>CSS</p>
                </div>

                <div>
                <img src={jsImg} alt="" className='h-15 w-15 cursor-pointer'/>
                <p className='ml-[-3px] cursor-pointer'>JAVASCRIPT</p>
                </div>

                <div>
                <img src={tailwindImg} alt="" className='h-15 w-15 cursor-pointer'/>
                <p className='cursor-pointer'>TAILWIND</p>
                </div>
            </div>
            <div className='flex justify-around mt-5'>

                <div>
                  <img src={reactImg} alt="" className='h-20 w-25 cursor-pointer'/>
                  <p className='ml-6 cursor-pointer'>REACTJS</p>
                </div>

                <div>
                  <img src={expressImg} alt="" className='h-20 w-30 ml-[-10px] cursor-pointer'/>
                  <p className='cursor-pointer ml-2'>EXPRESSJS</p>
                </div>

                <div>
                  <img src={nodeImg} alt="" className='h-20 w-20 cursor-pointer ml-[-5px]'/>
                  <p className='ml-1 cursor-pointer'>NODEJS</p>
                </div>

                <div>
                  <img src={mongoImg} alt="" className='h-20 w-25 cursor-pointer'/>
                  <p className='ml-2 cursor-pointer'>MONGODB</p>
                </div>
            </div>
            <p className='border-1 block w-fit mx-auto px-5 py-1 rounded-md mt-8'>Languages</p>
            <div className='flex justify-around mt-5'>
              <div>
                <img src={cImg} alt="" className='h-18 w-18 ml-11 cursor-pointer'/>
                <p className='ml-18 cursor-pointer'>C</p>
              </div>
              <div>
                <img src={cplusImg} alt="" className='h-19 w-19 ml-11 cursor-pointer'/>
                <p className='ml-17 cursor-pointer'>C++</p>
              </div>
            </div>
            <p className='border-1 block w-fit mx-auto px-5 py-1 rounded-md mt-3'>Tools</p>
            <div className='flex justify-around mt-5'>
              <div>
                <img src={gitImg} alt="" className='h-18 w-18 ml-11 cursor-pointer'/>
                <p className='ml-18 cursor-pointer'>Git</p>
              </div>
              <div>
                <img src={gitHubImg} alt="" className='h-19 w-19 ml-11 cursor-pointer'/>
                <p className='ml-15 cursor-pointer'>GitHub</p>
              </div>
              <div>
                <img src={postmanIng} alt="" className='h-19 w-19 ml-11 cursor-pointer'/>
                <p className='ml-14.5 cursor-pointer'>Postman</p>
              </div>
            </div>
          </div>
    </div>
  )
}

export default Skills;