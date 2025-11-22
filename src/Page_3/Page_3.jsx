import React from 'react'
import Button_3 from '../Button_3/Button_3'
import Form from '../Form_name/Form'
import Form_number from '../Form_number/Form_number'

const Page_3 = () => {
    return (
        <div className='page_icon'>
            <div className='img_background'>
                <div className='page_icon_bg '>
                    <img src="/public/imgForm 1.svg" alt="" />
                </div>
                <div className='page_icon_text'>
                    <div className='flex justify-end gap-15 px-3'>
                        <div className='big_text'>
                            <h1 className='font-big-size font-bold  text-5xl leading-[131%] py-5'>
                                Leave a request for<br/>
                                a free<br/>
                                consultation
                            </h1>
                            <p className='font-small-size font-regular leading-[183%] text-lg'>
                                We will call you<br/>
                                back shortly
                            </p>
                        </div>
                        <div className='form_text'>
                            <div className='form_name'>
                                <Form/>
                            </div>
                            <div className='form_number'>
                                <Form_number/>
                            </div>
                            <div className='btn_3'>
                                <Button_3/>
                            </div>
                            <div className='px-23'>
                                <p className='font-small-size font-regular text-xs'>
                                    By clicking the button, you agree<br/>
                                    to the <span className='small_text text-[#7bc6ff]'><a href="#">processing of personal data</a></span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Page_3
