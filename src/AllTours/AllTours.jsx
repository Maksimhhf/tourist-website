import React from 'react'
import { motion } from "motion/react"
import { Link } from 'react-router-dom'
import Calendar_web from '../Calendar/Calendar_web';
import { useState } from 'react';


const AllTours = () => {
    const [selectedDate, setSelectedDate] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

    const toursData = [
        {
            id: 't1',
            title: 'Sun and Tales of Turkey',
            price: '$100',
            country: 'Türkiye', city: 'Istanbul',
            durationDays: 4, rating: 4.9,
            image: '/public/turkey1.jpg',
            highlights: ['City of two continents', 'Historical Sultanahmet', 'Bosphorus Cruise', 'Galata and Taksim', 'Dolmabahce Palace'],
            description: 'Istanbul is a city where two continents and thousands of stories meet. This tour will take you through the majestic palaces of the sultans, ancient mosques and bustling bazaars.'
        },
        {
            id: 't2',
            title: 'Roman Charm',
            price: '$100',
            country: 'Italy', city: 'Rome',
            durationDays: 5, rating: 5.0,
            image: '/public/rim1.webp',
            highlights: ['Colosseum and Roman Forum', 'Pantheon', 'Piazza Navona and the Fountain of the Four Rivers', "Vatican: St. Peter's Basilica and the Sistine Chapel", 'The Spanish Steps and Plaza de España'],
            description: "The Eternal City awaits you! Stroll through the Colosseum and the Roman Forum, admire the Pantheon and fountains, discover the Vatican and the grandeur of St. Peter's Basilica."
        },
        {
            id: 't3',
            title: 'Secrets of the Pyramids',
            price: '$100',
            country: 'Egypt', city: 'Cairo',
            durationDays: 4, rating: 4.7,
            image: '/public/Egypt.webp',
            highlights: ['The Pyramids of Giza and the Great Sphinx', 'Egyptian Museum in Tahrir Square', 'Saladin Citadel and Mosque of Muhammad Ali', 'Khan el-Khalili: The Historical Bazaar', 'Coptic Cairo'],
            description: 'Go to the heart of Egypt and touch the secrets of the ancient pyramids. Visit the Pyramids of Giza and the Great Sphinx, explore the historical museums and markets of Cairo.'
        },
        {
            id: 't4',
            title: 'Sunny Siesta in Barcelona',
            price: '$100',
            country: 'Spain', city: 'Barcelona',
            durationDays: 3, rating: 4.8,
            image: '/public/Spanish.jpg',
            highlights: ['Architectural masterpieces of Gaudi', ' Gothic Quarter and Old Town', 'Historical center', 'Cultural Treasures', 'Modern architecture'],
            description: 'Barcelona is a city where life flows in the rhythm of a holiday. You will see the famous works of Antoni Gaudi, walk through the Gothic Quarter, enjoy street performances and feel the unique atmosphere of Catalonia.'
        },
        {
            id: 't5',
            title: 'In the rhythm of Bangkok',
            price: '$100',
            country: 'Thailand', city: 'Bangkok',
            durationDays: 5, rating: 4.9,
            image: '/public/Thailand.jpg',
            highlights: ['Royal Temples and Palaces', 'Floating markets and river life', 'Cultural characteristics', 'Cultural Treasures', 'Museums and Art'],
            description: 'Immerse yourself in the vibrant and contrasting Bangkok, a city of golden temples, floating markets and royal palaces. Explore cultural heritage, immerse yourself in the life of a metropolis.'
        }
    ]


    return (
        <>
            <div className='all_tours'>
                <div>
                    <div className='all_tours_header flex justify-between'>
                        <Link to='/'>
                            <div className='at_logo'>
                            <img src="/public/iconLogoDark 1.svg" alt="" />
                        </div>
                        </Link>
                        <div>
                            <button className='btn_tours' onClick={() => setIsOpen(true)}>Select date</button>

                            {isOpen && (
                                <div
                                className="calendar-overlay"
                                onClick={() => setIsOpen(false)}
                                style={{
                                    position: "fixed",
                                    top: 0,
                                    left: 0,
                                    width: "100vw",
                                    height: "100vh",
                                    background: "rgba(0,0,0,0.5)", 
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    zIndex: 1000,
                                }}
                                >
                                    <div
                                    className="calendar-container"
                                    onClick={(e) => e.stopPropagation()} 
                                    style={{
                                    width: "90vw",
                                    height: "90vh",
                                    background: "transparent",
                                    padding: "20px",
                                    borderRadius: "10px",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    }}
                                    >
                                    <Calendar_web
                                    selected={selectedDate}
                                    inline
                                    />
                                    </div>
                                </div>
                            )}
                        </div>
                        
                    </div>
                    <div>
                        <p className='at_text flex justify-center items-center text-6xl font-medium'>
                            All tours
                        </p>
                    </div>
                    <div className='pole px-30 text-black'>
                    </div>
                </div>
                <div>
                    <div className='grid py-15 px-20'>
                        {toursData.map((tour) => (
                            <div className='grid_cards' key={tour.id}>
                                <div className='grid_img'>
                                    <img src={tour.image} alt="" />
                                </div>
                                <div>
                                    <div className='grid_text'>
                                        <p className='grid_country'>{tour.country}, {tour.city}</p>
                                    </div>
                                    <div className='grid_grade'>
                                        <p className='grid_durationDays'>Duration: {tour.durationDays} days</p>
                                        <div className='grid_star'>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"></path></svg>
                                        <p className='grid_tour'> {tour.rating}</p>
                                        </div>
                                    </div>
                                    <div className='grid_description'>
                                        <p>{tour.description}</p>
                                    </div>
                                    <Link to={`/tour/${tour.id}`}>
                                        <div className='grid_btn'>
                                            <p>More details</p>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </>
    )
}

export default AllTours
