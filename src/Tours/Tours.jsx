import React from 'react'
import { Link, useParams  } from 'react-router-dom'

const Tours = () => {
    const { date } = useParams(); 

    const formattedDate = new Date(date).toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    const toursData = [
        {
            id: 't1',
            title: 'Sun and Tales of Turkey',
            country: 'Türkiye', city: 'Istanbul',
            durationDays: 4, rating: 4.9,
            image: './../../public/turkey1.jpg',
            highlights: ['City of two continents', 'Historical Sultanahmet', 'Bosphorus Cruise', 'Galata and Taksim', 'Dolmabahce Palace'],
            // description: 'Погрузитесесь в завораживающий мир города, который тысячу лет был сердцем двух великих империй! Стамбул — единственный город на планете, раскинувшийся на двух континентах, где Европа и Азия сливаются в неповторимом танце культур.'
            description: 'Istanbul is a city where two continents and thousands of stories meet. This tour will take you through the majestic palaces of the sultans, ancient mosques and bustling bazaars filled with the aroma of spices and fresh coffee.'
        },
        {
            id: 't2',
            title: 'Roman Charm',
            country: 'Italy', city: 'Rome',
            durationDays: 5, rating: 5.0,
            image: './../../public/rim1.webp',
            highlights: ['Colosseum and Roman Forum', 'Pantheon', 'Piazza Navona and the Fountain of the Four Rivers', "Vatican: St. Peter's Basilica and the Sistine Chapel", 'The Spanish Steps and Plaza de España'],
            // description: 'Откройте для себя магию Рима в незабываемом путешествии по столице древней империи! Наш тур проведет вас по легендарным улицам, где каждый камень хранит историю величия и славы.'
            description: "The Eternal City awaits you! Stroll through the Colosseum and the Roman Forum, admire the Pantheon and fountains, discover the Vatican and the grandeur of St. Peter's Basilica. Immerse yourself in the history, art and spirit of Rome."
        },
        {
            id: 't3',
            title: 'Secrets of the Pyramids',
            country: 'Egypt', city: 'Cairo',
            durationDays: 4, rating: 4.7,
            image: './../../public/Egypt.webp',
            highlights: ['The Pyramids of Giza and the Great Sphinx', 'Egyptian Museum in Tahrir Square', 'Saladin Citadel and Mosque of Muhammad Ali', 'Khan el-Khalili: The Historical Bazaar', 'Coptic Cairo'],
            // description: 'Приглашаем вас в захватывающий тур "Тайны Пирамид: Путешествие по Нилу", где вы откроете для себя сердце Египта — Каир! За 4 дня вы погрузитесь в древнюю историю фараонов, исламское наследие и уникальную атмосферу этого многоликого города.'
            description: 'Go to the heart of Egypt and touch the secrets of the ancient pyramids. Visit the Pyramids of Giza and the Great Sphinx, explore the historical museums and markets of Cairo, immerse yourself in the atmosphere of centuries-old culture and ancient civilizations.'
        },
        {
            id: 't4',
            title: 'Sunny Siesta in Barcelona',
            country: 'Spain', city: 'Barcelona',
            durationDays: 3, rating: 4.8,
            image: './../../public/Spanish.jpg',
            highlights: ['Architectural masterpieces of Gaudi', ' Gothic Quarter and Old Town', 'Historical center', 'Cultural Treasures', 'Modern architecture'],
            // description: 'Окунитесь в магическую атмосферу города, где готические соборы соседствуют с фантастическими творениями Гауди, а древние римские стены хранят тайны двух тысячелетий истории.'
            description: 'Barcelona is a city where life flows in the rhythm of a holiday. You will see the famous works of Antoni Gaudi, walk through the Gothic Quarter, enjoy street performances and feel the unique atmosphere of Catalonia.'
        },
        {
            id: 't5',
            title: 'In the rhythm of Bangkok',
            country: 'Thailand', city: 'Bangkok',
            durationDays: 5, rating: 4.9,
            image: './../../public/Thailand.jpg',
            highlights: ['Royal Temples and Palaces', 'Floating markets and river life', 'Cultural characteristics', 'Cultural Treasures', 'Museums and Art'],
            // description: 'Откройте для себя волшебный мир Бангкока — города контрастов, где древние традиции встречаются с современной жизнью, а золотые шпили храмов отражаются в водах каналов.'
            description: 'Immerse yourself in the vibrant and contrasting Bangkok, a city of golden temples, floating markets and royal palaces. Explore cultural heritage, immerse yourself in the life of a metropolis and feel the magic of Thai traditions.'
        }
    ]


    return (
        <div className='tours_page'>
            <div className='tours_header  flex justify-between'>
                <Link to='/'>
                    <div className='at_logo'>
                        <img src="./../../public/iconLogoDark 1.svg" alt="" />
                    </div>
                </Link>
            </div>
            <div className='date_selection'>
                <h2>Selected date: {formattedDate}</h2> 
            </div>
            <div className='tour_cards'>
                {toursData.map((t) => (
                <div key={t.id} className="tour_card">
                    <div className='card' >
                        <div className='tour_icon'>
                            <img src={t.image} alt={t.title} />
                            <p className='country_city'>{t.country}, {t.city}</p>
                        </div>
                        <div className='tour_text'>
                            <div className='grade'>
                                <p className='durationDays'>Duration: {t.durationDays} days</p>
                               <div className='star'>
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"></path></svg>
                                    <p className='rating_tour'> {t.rating}</p>
                               </div>
                            </div>
                             <h3 className='title'>{t.title}</h3>
                            
                            <p className='description'>{t.description}</p>
                            <Link to={`/tour/${t.id} `}className='link_page_tour'>
                                <p>
                                    Next
                                </p>
                            </Link>
                        </div>
                    </div>
                </div>
                ))}
            </div>
        </div>
    )
}

export default Tours
