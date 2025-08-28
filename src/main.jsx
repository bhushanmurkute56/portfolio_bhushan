import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router';
import App from "./App.jsx";
import "./App.css"
import Navbar from "./View/Navbar"
import HeroSection from './Component/HeroSection';
import AboutMe from './Component/AboutMe';
import Skills from "./Component/Skills";
import Projects from './Component/Projects';
import Footer from "./View/Footer";

const root = createRoot(document.getElementById('root'));

root.render(
<BrowserRouter>
    <Routes>
        <Route path='/' element={<App />}></Route>
        <Route path='/navbar' element={<Navbar />}></Route>
        <Route path='/herosection' element={<HeroSection />}></Route>
        <Route path='/aboutme' element={<AboutMe />}></Route>
        <Route path='/skills' element={<Skills/>}></Route>
        <Route path='/projects' element={<Projects />}></Route>
        <Route path='/footer' element={<Footer />}></Route>
    </Routes>
</BrowserRouter>
)