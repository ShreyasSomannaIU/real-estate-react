import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { motion } from 'motion/react';

const About = () => {
  return (
    <motion.div>
      <Navbar/>
      <div className="max-w-6xl mx-auto px-6 py-12">
  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">About the Project</h2>
  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    Welcome to <strong>RealEstatePro</strong>, an exclusive real estate development that redefines luxury living in the heart of the city. Thoughtfully designed to harmonize modern architecture with natural surroundings, Skyline Residences is a sanctuary for those who value both sophistication and serenity.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    Spread across <strong>15 acres</strong> of lush landscape, this premium gated community offers a range of high-end villas and smart apartments that cater to contemporary urban lifestyles. Each unit has been carefully crafted with attention to detail, featuring spacious interiors, high ceilings, and floor-to-ceiling windows that allow abundant natural light and offer stunning views of the skyline and greenery.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    The project features over <strong>20 luxury residences</strong>, each equipped with world-class amenities including modular kitchens, imported fittings, private balconies, smart home automation, and eco-friendly materials. The design emphasizes sustainability and elegance, ensuring that every home is both functional and beautiful.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    Residents enjoy access to a host of on-site facilities such as a <strong>clubhouse, infinity pool, fitness center, yoga lawn, jogging tracks, multipurpose hall, rooftop lounge</strong>, and dedicated play areas for children. The community is also supported by 24/7 security, power backup, high-speed internet connectivity, and dedicated maintenance services.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    Strategically located just <strong>10 minutes from the city center</strong>, Skyline Residences offers unmatched connectivity to business hubs, international schools, healthcare facilities, shopping malls, and entertainment zones. It strikes the perfect balance between peaceful suburban life and the convenience of urban living.
  </p>

  <p className="text-gray-700 text-lg leading-relaxed mb-4">
    Whether you're a first-time buyer, a growing family, or an investor, Skyline Residences presents an extraordinary opportunity to own a home that reflects your aspirations. Come be a part of a vibrant community where luxury meets lifestyle.
  </p>
</div>
    <Footer/>
    </motion.div>
  )
}

export default About
