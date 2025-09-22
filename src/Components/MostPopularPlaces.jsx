import React from 'react';
import {motion} from 'motion/react'
const places = [
  {
    name: 'Los Angeles',
    properties: 10,
    image: '/images/Pop1.jpeg', 
  },
  {
    name: 'San Francisco',
    properties: 8,
    image: '/images/Pop2.jpeg',
  },
  {
    name: 'Las Vegas',
    properties: 29,
    image: '/images/Pop3.jpeg',
  },
  {
    name: 'New York City',
    properties: 5,
    image: '/images/Pop4.jpeg',
  },
];

const MostPopularPlaces = () => {
  return (
    <motion.div 
    initial={{opacity: 0, x:-200}}
      transition={{duration: 1}}
      whileInView={{opacity:1, x:0}}
      viewport={{twice: true}}
    className='bg-white'>
    <section className="px-6 py-12 max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h3 className="text-blue-600 font-semibold uppercase text-4xl">Top Places</h3>
        <h1 className="text-6xl font-bold mt-2">Most Popular Places</h1>
        <p className="text-gray-800 mt-4 max-w-xl mx-auto">
          Discover the most sought-after destinations to live, invest, or vacation.
        From the vibrant streets of New York City to the sun-kissed rooftops of Los Angeles, 
        these cities offer the perfect blend of luxury, lifestyle, and location. 
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        <div className="md:row-span-2 row">
          <PlaceCard place={places[0]} />
        </div>
        <PlaceCard place={places[1]} />                               
        <PlaceCard place={places[2]} />
        <div className="md:col-span-2">
          <PlaceCard place={places[3]} />
        </div>
      </div>
    </section>
    </motion.div>
  );
};

const PlaceCard = ({ place }) => (
  <div className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
    <img src={place.image} alt={place.name} className="w-full h-64 object-cover" />
    <div className="absolute bottom-4 left-4 bg-white/75 px-4 py-2 rounded-md">
      <h4 className="font-semibold text-lg">{place.name}</h4>
      <p className="text-sm text-gray-500">
        {place.properties.toString().padStart(2, '0')} Properties
      </p>
    </div>
  </div>
);


export default MostPopularPlaces;
