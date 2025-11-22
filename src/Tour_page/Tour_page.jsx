import { div } from 'motion/react-client'
import React from 'react'
import { Link, useParams } from 'react-router-dom'

const Tour_page = () => {
    const { id } = useParams();

    const toursData = [
        {
            id: 't1',
            title: 'Sun and Tales of Turkey',
            country: 'Türkiye', city: 'Istanbul',
            durationDays: 4, rating: 4.9,
            image: './../../public/turkey1.jpg',
            highlights: ['City of two continents', 'Historical Sultanahmet', 'Bosphorus Cruise', 'Galata and Taksim', 'Dolmabahce Palace'],
            description: 'Istanbul is a city where two continents and thousands of stories meet. This tour will take you through the majestic palaces of the sultans, ancient mosques, and bustling bazaars filled with the aroma of spices and fresh coffee. Explore the legendary Hagia Sophia, where centuries of history whisper through its walls, and marvel at the intricate beauty of the Blue Mosque. Wander through the winding streets of the old town, discover hidden courtyards and artisan shops, and feel the vibrant energy of local life. Sail along the Bosphorus to witness the city’s stunning skyline, dotted with minarets and historic mansions, while tasting fresh seafood along the waterfront. Immerse yourself in the rich culinary culture, from traditional Turkish tea and baklava to flavorful street food. With every step, Istanbul tells a story – a story of empires, cultures, and traditions intertwined – offering you an unforgettable journey that will awaken your senses and inspire your imagination.'
        },
        {
            id: 't2',
            title: 'Roman Charm',
            country: 'Italy', city: 'Rome',
            durationDays: 5, rating: 5.0,
            image: './../../public/rim1.webp',
            highlights: ['Colosseum and Roman Forum', 'Pantheon', 'Piazza Navona and the Fountain of the Four Rivers', "Vatican: St. Peter's Basilica and the Sistine Chapel", 'The Spanish Steps and Plaza de España'],
            description: "Rome, the Eternal City, is a place where history, art, and culture come alive at every corner. This tour will guide you through iconic landmarks such as the Colosseum, where gladiators once fought for glory, and the Roman Forum, the heart of ancient civilization. Marvel at the breathtaking beauty of the Pantheon, wander through cobblestone streets lined with charming cafes and artisan shops, and toss a coin into the Trevi Fountain to make a wish. Explore the Vatican City, home to St. Peter’s Basilica and the world-renowned Sistine Chapel, where Michelangelo’s masterpieces leave visitors in awe. Savor authentic Italian cuisine, from hand-rolled pasta and wood-fired pizza to gelato enjoyed in sunlit piazzas. As you stroll through piazzas adorned with centuries-old statues and fountains, every step tells a story of emperors, artists, and visionaries who shaped the city. Rome invites you to immerse yourself in its rich tapestry of history and culture, promising unforgettable experiences, breathtaking sights, and memories that will last a lifetime."
        },
        {
            id: 't3',
            title: 'Secrets of the Pyramids',
            country: 'Egypt', city: 'Cairo',
            durationDays: 4, rating: 4.7,
            image: './../../public/Egypt.webp',
            highlights: ['The Pyramids of Giza and the Great Sphinx', 'Egyptian Museum in Tahrir Square', 'Saladin Citadel and Mosque of Muhammad Ali', 'Khan el-Khalili: The Historical Bazaar', 'Coptic Cairo'],
            description: 'Cairo, the vibrant capital of Egypt, is a city where ancient history meets modern life. This tour will take you through the awe-inspiring wonders of the past, including the legendary Pyramids of Giza and the mysterious Sphinx, standing as timeless symbols of human ingenuity. Explore the treasures of the Egyptian Museum, where golden artifacts and pharaonic relics tell stories of powerful dynasties, and wander through the bustling streets of Khan El Khalili bazaar, filled with the aroma of spices, incense, and freshly brewed tea. Cruise along the Nile River at sunset, marveling at the city’s skyline as it glows in warm hues, and taste authentic Egyptian cuisine, from savory koshari to sweet baklava. Experience the energy of Cairo’s streets, where ancient traditions blend seamlessly with modern culture, and discover hidden mosques, historic neighborhoods, and vibrant marketplaces. Every corner of Cairo reveals a new chapter in a story thousands of years in the making, promising an unforgettable journey that will captivate your imagination and leave lasting memories.'
        },
        {
            id: 't4',
            title: 'Sunny Siesta in Barcelona',
            country: 'Spain', city: 'Barcelona',
            durationDays: 3, rating: 4.8,
            image: './../../public/Spanish.jpg',
            highlights: ['Architectural masterpieces of Gaudi', ' Gothic Quarter and Old Town', 'Historical center', 'Cultural Treasures', 'Modern architecture'],
            description: 'Barcelona, the jewel of Catalonia, is a city where art, architecture, and Mediterranean charm come together in perfect harmony. This tour will take you through the masterpieces of Antoni Gaudí, including the whimsical Sagrada Família and the colorful Park Güell, where every corner feels like a work of art. Stroll along the lively streets of Las Ramblas, explore the historic Gothic Quarter with its narrow alleyways and hidden plazas, and admire the vibrant waterfront of Barceloneta Beach. Indulge in authentic Catalan cuisine, from fresh seafood and tapas to sweet churros, and experience the energy of bustling markets like La Boqueria, alive with colors, aromas, and local flavors. Discover the fusion of tradition and modernity in Barcelona’s squares, streets, and art galleries, and feel the rhythm of the city in its music, festivals, and nightlife. Every step in Barcelona reveals a story of creativity, culture, and passion, offering an unforgettable journey that will inspire your senses and leave lasting memories.'
        },
        {
            id: 't5',
            title: 'In the rhythm of Bangkok',
            country: 'Thailand', city: 'Bangkok',
            durationDays: 5, rating: 4.9,
            image: './../../public/Thailand.jpg',
            highlights: ['Royal Temples and Palaces', 'Floating markets and river life', 'Cultural characteristics', 'Cultural Treasures', 'Museums and Art'],
            description: 'Bangkok, the vibrant heart of Thailand, is a city where tradition meets modern energy and every street tells a story. This tour will take you through dazzling temples like Wat Pho and Wat Arun, where intricate architecture and golden spires reflect centuries of Thai culture and spirituality. Wander through bustling markets and floating bazaars, alive with the aromas of exotic spices, tropical fruits, and sizzling street food. Cruise along the Chao Phraya River, watching the city’s skyline shimmer in the sunlight, and taste authentic Thai dishes, from savory pad thai and green curry to sweet mango sticky rice. Explore hidden alleyways, experience traditional Thai arts, and immerse yourself in the lively nightlife that blends modern sophistication with local charm. Bangkok invites you to dive into its rich history, vibrant culture, and unforgettable flavors, offering a journey full of excitement, wonder, and memories that will last a lifetime.'
        }
    ]
    const tour = toursData.find((t) => t.id === id);
    if (!tour) return <h2>Tour not found</h2>;

    return (
        <div className='tour'>
            <div className='tour_header  flex justify-between'>
                <Link to='/'>
                    <div className='at_logo'>
                        <img className='tour_img' src="./../../public/iconLogoDark 1.svg" alt="" />
                    </div>
                </Link>
            </div>
            <div className='tour_page_card'>
                <div className='tour_image'>
                    <img src={tour.image} alt="" />
                </div>
                <div className='tour_grade'>
                    <p className='tour_durationDays'>Duration: {tour.durationDays} days</p>
                    <div className='tour_star'>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="10" height="10" fill="currentColor"><path d="M12.0006 18.26L4.94715 22.2082L6.52248 14.2799L0.587891 8.7918L8.61493 7.84006L12.0006 0.5L15.3862 7.84006L23.4132 8.7918L17.4787 14.2799L19.054 22.2082L12.0006 18.26Z"></path></svg>
                        <p className='tour_rating'> {tour.rating}</p>
                    </div>
                </div>
                <div>
                    <p className='tour_description'>{tour.description}</p>
                    <p className='tour_text'>What are you visiting:</p>
                    <p className='tour_highlights'>{tour.highlights.map((item, index) => (
                        <p key={index}>{item}</p>
                    ))}</p>
                    <p className='tour_btn'>
                        Make a reservation
                    </p>
                </div>
            </div>
        </div>
  );
}

export default Tour_page
