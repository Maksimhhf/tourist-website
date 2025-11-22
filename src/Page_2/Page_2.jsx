import React from 'react'
import Icon_Page_2 from '../Icon_Page_2/Icon_Page_2'
import Button_2 from '../Button_2/Button_2'
import { motion } from "motion/react"
import { Link } from 'react-router-dom'

const Page_2 = () => {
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
            <div>
                <div className='flex justify-between py-60 px-25 relative'>
                    <motion.div
                        initial='initial'
                        whileInView='inView' 
                        viewport={{ amount: 0.2, once: false }}
                        variants={myAnimation}
                        transition={{ delay: 0.6 }}>
                        <Icon_Page_2/>
                    </motion.div>
                    <div>
                        <motion.h1 
                            initial='initial'
                            whileInView='inView' 
                            viewport={{ amount: 0.2, once: false }}
                            variants={myAnimation}
                            transition={{ delay: 0.3 }}
                            className='font-big-size font-bold text-5xl py-5'>
                            View all tour<br/>
                            destinations
                        </motion.h1>
                        <motion.p 
                            initial='initial'
                            whileInView='inView' 
                            viewport={{ amount: 0.2, once: false }}
                            variants={myAnimation}
                            transition={{ delay: 0.5 }}
                            className='font-small-size font-normal text-lg'>
                            Ocean shores and wild beaches with rare<br/>
                            tree<br/>
                            species.<br/>
                            Architecture of different countries<br/>
                            and pristine wild nature
                        </motion.p>
                        <Link to='/tours'>
                            <motion.div
                            initial='initial'
                            whileInView='inView' 
                            viewport={{ amount: 0.2, once: false }}
                            variants={myAnimation}
                            transition={{ delay: 0.7 }}>
                            <Button_2/>
                        </motion.div>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Page_2
