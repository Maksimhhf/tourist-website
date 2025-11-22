import React from 'react'
import Links_2 from '../Links_2/Links_2'
import { motion } from "motion/react"
import { Link } from 'react-router-dom';

const Footer = () => {

    const myAnimation = {
        initial: { 
        opacity: 0, 
        y: 10 
        },
        inView: { 
        opacity: 1, 
        y: 0,  
        },
    };

    return (
        <>
            <div className='footer flex justify-between px-20 py-15 text-[#90a4b2]'>
                <div className='flex justify-between gap-30'>
                    <Link to='/'>
                        <motion.a 
                        initial='initial'
                        whileInView='inView' 
                        viewport={{ amount: 0.2, once: false }}
                        variants={myAnimation}
                        transition={{ delay: 0.3 }}
                        className='logo_page_4' href="#">
                        <img src="/public/iconLogoDark 1.svg" alt="" />
                    </motion.a>
                    </Link>
                    <div>
                        <ul className='footer_text flex justify-between gap-40'>
                            <motion.li
                                initial='initial'
                                whileInView='inView' 
                                viewport={{ amount: 0.2, once: false }}
                                variants={myAnimation}
                                transition={{ delay: 0.5 }}>
                                    <a href='#'>
                                        Privacy<br/> 
                                        Policy
                                    </a>
                            </motion.li>
                            <motion.li
                                initial='initial'
                                whileInView='inView' 
                                viewport={{ amount: 0.2, once: false }}
                                variants={myAnimation}
                                transition={{ delay: 0.7 }}>
                                <a href="#">
                                    Agreement on processing<br/> 
                                    personal data
                                </a>
                            </motion.li>
                        </ul>
                    </div>
                </div>
                <motion.div
                    initial='initial'
                    whileInView='inView' 
                    viewport={{ amount: 0.2, once: false }}
                    variants={myAnimation}
                    transition={{ delay: 0.5 }}>
                    <Links_2/>
                </motion.div>
            </div>
        </>
    )
}

export default Footer
