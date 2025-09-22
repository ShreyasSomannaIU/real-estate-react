import React from 'react'
import { MapPin, Bed, Bath, Square, Heart, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dummycard = () => {
    function handleClick(){
        return Card.jsx
    }
    const properties = [
    {
      id: 1,
      title: 'Modern Luxury Villa',
      location: 'Beverly Hills, CA',
      price: '$2,850,000',
      image: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 5,
      baths: 4,
      sqft: '4,200',
      type: 'Villa'
    },
    {
      id: 2,
      title: 'Downtown Penthouse',
      location: 'Manhattan, NY',
      price: '$3,200,000',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 3,
      baths: 3,
      sqft: '2,800',
      type: 'Penthouse'
    },
    {
      id: 3,
      title: 'Waterfront Estate',
      location: 'Miami Beach, FL',
      price: '$4,100,000',
      image: 'https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 6,
      baths: 5,
      sqft: '5,500',
      type: 'Estate'
    },
    {
      id: 4,
      title: 'Contemporary Townhouse',
      location: 'San Francisco, CA',
      price: '$1,850,000',
      image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 4,
      baths: 3,
      sqft: '3,200',
      type: 'Townhouse'
    },
    {
      id: 5,
      title: 'Garden View Apartment',
      location: 'Seattle, WA',
      price: '$850,000',
      image: 'https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 2,
      baths: 2,
      sqft: '1,400',
      type: 'Apartment'
    },
    {
      id: 6,
      title: 'Suburban Family Home',
      location: 'Austin, TX',
      price: '$650,000',
      image: 'https://images.pexels.com/photos/1396126/pexels-photo-1396126.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 4,
      baths: 3,
      sqft: '2,900',
      type: 'House'
    },
    {
      id: 7,
      title: 'Suburban Family Home',
      location: 'Austin, TX',
      price: '$650,000',
      image: 'https://images.pexels.com/photos/1396126/pexels-photo-1396126.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 4,
      baths: 3,
      sqft: '2,900',
      type: 'House'
    },
     {
      id: 8,
      title: 'Suburban Family Home',
      location: 'Austin, TX',
      price: '$650,000',
      image: 'https://images.pexels.com/photos/1396126/pexels-photo-1396126.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop',
      beds: 4,
      baths: 3,
      sqft: '2,900',
      type: 'House'
    }
  ];
  return (
    <div>
      <section id="properties" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our handpicked selection of premium properties, 
            each offering unique features and exceptional value.
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {property.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all duration-300">
                    <Heart size={16} className="text-gray-600 hover:text-red-500" />
                  </button>
                  <button className="bg-white bg-opacity-90 p-2 rounded-full hover:bg-opacity-100 transition-all duration-300">
                    <Eye size={16} className="text-gray-600 hover:text-blue-500" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-3">
                    <MapPin size={16} className="mr-1" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">
                    {property.price}
                  </div>
                </div>

                {/* Property Details */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Bed size={16} />
                    <span className="text-sm">{property.beds}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Bath size={16} />
                    <span className="text-sm">{property.baths}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <Square size={16} />
                    <span className="text-sm">{property.sqft} sqft</span>
                  </div>
                </div>

                {/* Action Button */}
                <Link to={'/Details'}>
                <button className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300" onClick={handleClick}>
                  View Details
                </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link to = {'/properties'}><button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
            View All Properties
          </button>
          </Link>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Dummycard
