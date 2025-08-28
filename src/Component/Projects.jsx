import React from 'react';
import emojiApp from './../assets/Projectimgs/emojiapp.png';
import todoApp from './../assets/Projectimgs/todoapp.png';
import { Link } from "react-router";

function Projects() {
  return (
    <div>
    <p className='text-center text-3xl mt-3'>My Projects</p>
    <div className='flex justify-center mt-10'>
        <div className='h-110 w-100 border-1 ml-30 rounded-lg shadow-2xl shadow-gray-100'>
            <img src={emojiApp} alt="" className='h-60 w-full p-5'/>
            <hr />
            <h2 className='text-center font-semibold text-xl'>Emoji App</h2>
            <p className='p-2'>A playful, responsive React app built with HTML, CSS, JAVASCRIPT, and REACTJS allowing users to change backgrounds, swap emojis, and zoom in/out for an interactive experience.</p>
            <div className='text-center'>
            <Link to={"https://github.com/bhushanmurkute56/emoji_app.git"} target='_blank'>
            <button className='border-1 px-2 py-1 m-2 cursor-pointer rounded-md'>Code</button>
            </Link>
            <Link to={"https://emojiappmain.netlify.app/"} target='_blank'>
            <button className='border-1 px-2 py-1 cursor-pointer rounded-md'>Demo</button>
            </Link>
            </div>
        </div>
        <div className='h-110 w-100 border-1 ml-30 rounded-lg shadow-2xl shadow-gray-100'>
            <img src={todoApp} alt="" className='h-60 w-full p-8'/>
            <hr />
            <h2 className='text-center font-semibold text-xl'>To Do App</h2>
            <p className='p-2'>A simple and responsive task manager built with HTML, CSS, and JAVASCRIPT allowing users to add, remove, and store tasks in local storage for persistent tracking.</p>
            <div className='text-center'>
                <Link to={"https://github.com/bhushanmurkute56/to-do-app.git"} target='_blank'><button className='border-1 px-2 py-1 m-2 cursor-pointer rounded-md'>Code</button></Link>
                <Link to={"https://zingy-youtiao-d6adec.netlify.app/"} target='_blank'><button className='border-1 px-2 py-1 cursor-pointer rounded-md'>Demo</button></Link>
            </div>
        </div>
    </div>
    </div>
  )
}

export default Projects;