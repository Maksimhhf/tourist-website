import React from 'react'
import { Link } from 'react-router-dom'

const Icon_Page_4 = () => {
    return (
        <>
            <div className='icon_page_4 text-white'>
                <div className='py-10 px-10'>
                    <h1 className='font-big-size font-bold text-2xl leading-[126%]'>
                        Review
                    </h1>
                    <p className='font-small-size font-regular text-lg py-2'>
                        Elena Ivanova
                    </p>
                </div>
                <div className='icon_page_text_4 flex  px-10 gap-110'>
                    <p className='font-small-size font-medium text-lg leading-[161%]'>
                        This was probably<br/>
                        the best vacation of my life...
                    </p>
                    <Link to='/tours' className='py-5'>
                        <svg width="31" height="16" viewBox="0 0 31 16" fill="none" xmlns="http://www.w3.org/   2000/svg">
                            <path d="M30.7071 8.70711C31.0976 8.31658   31.0976 7.68342 30.7071 7.29289L24.3431 0.928932C23.9526 0.538408 
                            23.3195 0.538408 22.9289 0.928932C22.5384 1.31946 22.5384 1.95262 22.9289 2.34315L28.5858 8L22.9289 13.6569C22.5384 
                            14.0474 22.5384 14.6805 22.9289 15.0711C23.3195 15.4616 23.9526 15.4616 24.3431 15.0711L30.7071 8.70711ZM0 9H30V7H0V9Z" 
                            fill="currentColor" />
                        </svg>
                    </Link>
                </div>
            </div>
        </>
    )
}

export default Icon_Page_4
