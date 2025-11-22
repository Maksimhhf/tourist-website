import React from 'react'
import Icon_Page_4 from '../Icon_Page_4/Icon_Page_4'
import Button_4 from '../Button_4/Button_4'
import { motion } from "motion/react"
import { Link } from 'react-router-dom'

const Page_4 = () => {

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
            <div className='page_4 flex justify-between px-20'>
                <div className='py-5'>
                    <div>
                        <motion.h1 
                            initial='initial'
                            whileInView='inView' 
                            viewport={{ amount: 0.2, once: false }}
                            variants={myAnimation}
                            transition={{ delay: 0.3 }}
                            className='font-big-size font-bold text-5xl leading-[131%]'>
                            What our travel<br/>
                            participants write
                        </motion.h1>
                    </div>
                    <div>
                        <motion.p 
                            initial='initial'
                            whileInView='inView' 
                            viewport={{ amount: 0.2, once: false }}
                            variants={myAnimation}
                            transition={{ delay: 0.5 }}
                            className='text_page_4 font-small-size font-regular text-lg leading-[183%]'>
                            87% of participants come on personal<br/>
                            recommendation from<br/>
                            friends. And every 4th travels with us<br/>
                            more than twice!
                        </motion.p>
                    </div>
                    <Link to='/tours'>
                        <motion.div
                        initial='initial'
                        whileInView='inView' 
                        viewport={{ amount: 0.2, once: false }}
                        variants={myAnimation}
                        transition={{ delay: 0.7 }}>
                        <Button_4/>
                    </motion.div>
                    </Link>
                </div>
                <div>
                    <motion.div
                        initial='initial'
                        whileInView='inView' 
                        viewport={{ amount: 0.2, once: false }}
                        variants={myAnimation}
                        transition={{ delay: 0.6 }}>
                        <Icon_Page_4/>
                    </motion.div>
                </div>
            </div>
        </>
    )
}

export default Page_4
