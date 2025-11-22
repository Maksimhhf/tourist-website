import React from 'react'

function showPopup() {
    document.getElementById('popup').style.display = 'block';
    document.getElementById('popup').classList.add('active');
}

function closeBtn () {
    document.getElementById('popup').style.display = 'none';
    document.getElementById('popup').classList.remove('active');
}

setTimeout(showPopup, 5000);

setInterval(showPopup, 5000);

const Popup = () => {
    return (
        <>
            <div className='popup font-[--font-logo]' id='popup'>
                <div className='popup_page' id='close'>
                    <button className='close' onClick={closeBtn}>
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M11.9997 10.5865L16.9495 5.63672L18.3637 7.05093L13.4139 12.0007L18.3637 16.9504L16.9495 18.3646L11.9997 13.4149L7.04996 18.3646L5.63574 16.9504L10.5855 12.0007L5.63574 7.05093L7.04996 5.63672L11.9997 10.5865Z"></path></svg>
                    </button>
                    <h1 className='popup_big_text font-bold text-2xl'>
                        Contact us 
                    </h1>
                    <p className='popup_small_text font-light text-lg'>
                        Call us to get advice,<br/>
                        our will advise you on
                        the place where<br/>
                        you want to go and help
                        you find other interesting places
                    </p>
                    <input type="text" placeholder='Enter your phone email' />
                    <input type="text" placeholder='Enter your phone number' />
                    <button className='popup_btn'>
                        Send
                    </button>
                </div>
            </div>
        </>
    )
}

export default Popup
