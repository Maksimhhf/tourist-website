import React from 'react'
import "./../App"
import Button_1 from '../Button_1/Button_1'
import Links_1 from '../Links_1/Links_1'
import { motion } from "motion/react"
import { Link } from 'react-router-dom'
import Page_2 from "./../Page_2/Page_2"
import Page_3 from "./../Page_3/Page_3"
import Page_4 from "./../Page_4/Page_4"

function burgerBtn() {
    const menuBtn = document.getElementById('burger')
    const menu = document.getElementById('menu')
    const overlay = document.getElementById('overlay')

    menuBtn.classList.toggle('active');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
}





const Home = () => {
    
    return (
        <div>
            <div className='page'>
                <img src='/public/bg2.jpg' className='z-0 img_bg absolute' autoPlay loop muted></img>
                <div className='page_home py-2'>
                    <motion.nav
                        initial={{ y: 100, opacity: 0 }} 
                        animate={{ y: 0, opacity: 1 }} 
                        transition={{ duration: 1.5 }}  
                        className='navigation text-white flex justify-between items-center z-100 '>
                        <div>
                            <Link to="/">
                                <img src="/public/iconLogoWhite 1.svg" alt="" />
                            </Link>
                        </div>
                        <div>
                            <div>
                                <ul className='nav_a flex justify-between gap-30 font-medium text-lg font-small-size'>
                                    <li>
                                        <Link to='/tours'>
                                            All tours
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to='/tours'>
                                            Reviews
                                        </Link>
                                    </li>
                                    <li>
                                        <Link to='/contacts'>
                                            Contacts
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                            
                        </div>
                       
                        <div className='burger_menu' onClick={burgerBtn}>
                            <button 
                                className='burger' 
                                id='burger'
                            >
                               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="currentColor">
                                   <path d="M3 4H21V6H3V4ZM3 11H21V13H3V11ZM3 18H21V20H3V18Z"></path>
                               </svg>
                            </button>
                            <div className='burger_slide z-1000 absolute' id='menu'>
                                <ul>
                                    <li className='py-3' >
                                        <Link to='/login' target='_blank'>
                                            Log in
                                        </Link>
                                    </li>
                                    <li className='py-3 relative'>
                                        <Link to="/signin" target='_blank'>
                                            Sign in
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        
                    </motion.nav>

                    <div className='text_big px-18 z-10 relative '>
                        <div className='text-white '>
                            <motion.div 
                                initial={{ y: 80, opacity: 0 }} 
                                animate={{ y: 0, opacity: 1 }} 
                                transition={{ duration: 1.8 }}  
                                className='font-bold text-7xl leading-[1.36] font-big-size'>
                                <h1>
                                    Travel where<br/>
                                    dreams come<br/>
                                    true
                                </h1>
                            </motion.div>
                            <motion.div
                                initial={{ y: 80, opacity: 0 }} 
                                animate={{ y: 0, opacity: 1 }} 
                                transition={{ duration: 1.8 }}
                                className='big_text_2 py-5 font-normal text-2xl font-small-size leading-[1.5]'>
                                <p>
                                    Tours to the most<br/>interesting countries of the world
                                </p>
                            </motion.div>
                            <motion.div
                                initial={{ y: 80, opacity: 0 }} 
                                animate={{ y: 0, opacity: 1 }} 
                                transition={{ duration: 1.8 }}>
                                <Button_1 />
                            </motion.div>
                        </div>
                        <motion.div 
                            initial={{ y: 80, opacity: 0 }} 
                            animate={{ y: 0, opacity: 1 }} 
                            transition={{ duration: 1.8 }}className='flex'>
                            <div>
                                <p className='big_text_3 text-white font-normal text-sm tracking-[.01em] font-small-size'>
                                    Subscribe on social networks
                                </p>
                                <Links_1/>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
            
            <Page_2/>
            <Page_3/>
            <Page_4/>
        </div>
        
    )
}

export default Home
