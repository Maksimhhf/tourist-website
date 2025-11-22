import { div } from 'motion/react-client'
import React from 'react'

const Filters = () => {
    return (
        <div className='filters py-5'>
            <div>
                <p className='px-10 py-3'>
                    Latest filters
                </p>
            </div>
            <div className='filt_inp num_1 '>
                <input type="checkbox" id='filter_input'/>
                <label className='filter_label'>Ocean view</label>
            </div>
        
            <div className='filt_inp num_1 justify-center'>
                <input type="checkbox" id='filter_input'/>
                <label className='filter_label'>Kitchen</label>
            </div>

            <div className='popular'>
                <div>
                    <p className='px-6 py-3'>
                        Popular filters
                    </p>
                </div>
                <div className='pop_filt_inp_2 pop_num_2 '>
                    <input type="checkbox" id='pop_filter_input_2'/>
                    <label className='pop_filter_label_2'>Breakfast</label>
                </div>
        
                <div className='pop_filt_inp_2 pop_num_2 justify-center'>
                    <input type="checkbox" id='pop_filter_input_2'/>
                    <label className='pop_filter_label_2'>All inclusive</label>
                </div>
                <div className='pop_filt_inp_2 pop_num_2 justify-center'>
                    <input type="checkbox" id='pop_filter_input_2'/>
                    <label className='pop_filter_label_2'>Pool</label>
                </div>
            </div>

            <div className='rating '>
                <div>
                    <p className='px-10 py-4'>
                        Rating
                    </p>
                </div>
                <div className='rat_filt_inp_3 rat_num_1 '>
                    <input type="checkbox" id='rat_filter_input_3'/>
                    <label className='rat_filter_label_3 pr-5'>Any</label>
                </div>
            
                <div className='rat_filt_inp_3 rat_num_1 justify-center'>
                    <input type="checkbox" id='rat_filter_input_3'/>
                    <label className='rat_filter_label_3'>Excellent 9+</label>
                </div>
                <div className='rat_filt_inp_3 rat_num_1 justify-center'>
                    <input type="checkbox" id='rat_filter_input_3'/>
                    <label className='rat_filter_label_3'>Very good 8+</label>
                </div>
                <div className='rat_filt_inp_3 rat_num_1 justify-center'>
                    <input type="checkbox" id='rat_filter_input_3'/>
                    <label className='rat_filter_label_3'>Good 7+</label>
                </div>
            </div>
            
        </div>
    )
}

export default Filters
