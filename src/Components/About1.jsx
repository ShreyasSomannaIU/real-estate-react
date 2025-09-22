import React from 'react';
import { Award, Users, Clock, TrendingUp, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const About1 = () => {
  const achievements = [
    { icon: Award, value: '5+', label: 'Years Experience' },
    { icon: Users, value: '500+', label: 'Happy Clients' },
    { icon: Clock, value: '1,000+', label: 'Properties Sold' },
    { icon: TrendingUp, value: '$0.5B+', label: 'Sales Volume' }
  ];

  const features = [
    'Expert Market Knowledge',
    'Personalized Service',
    'Proven Track Record',
    'Professional Network',
    'Technology Driven',
    'Full-Service Support'
  ];

  return (

    <div>
    <motion.section 
    initial={{opacity: 0, x:-200}}
      transition={{duration: 1}}
      whileInView={{opacity:1, x:0}}
      viewport={{twice: true}}
    id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              About RealShed
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              For over 15 years, RealShed has been the trusted partner for thousands of 
              families in their real estate journey. We combine deep market expertise 
              with cutting-edge technology to deliver exceptional results.
            </p>
            
            <div className="prose prose-lg text-gray-600 mb-8">
              <p>
                Our team of experienced professionals understands that buying or selling 
                a home is one of life's most significant decisions. That's why we're 
                committed to providing personalized service, expert guidance, and 
                innovative solutions that make the process smooth and successful.
              </p>
            </div>

            {/* Features List */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <Link to={'/about'}><button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
              Learn More About Us
            </button>
            </Link>
          </div>

          {/* Image and Stats */}
          <div>
            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8">
              <img
                src="https://images.pexels.com/photos/3184295/pexels-photo-3184295.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Real estate team"
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-bold mb-2">Your Success is Our Mission</h3>
                <p className="text-blue-100">Dedicated to exceptional service and results</p>
              </div>
            </div>

            {/* Achievement Stats */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => {
                const IconComponent = achievement.icon;
                return (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
                  >
                    <div className="bg-blue-600 text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <IconComponent size={24} />
                    </div>
                    <div className="text-2xl font-bold text-gray-800 mb-1">
                      {achievement.value}
                    </div>
                    <div className="text-gray-600 text-sm">
                      {achievement.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="mt-20 text-center">
          <div className="bg-amber-50 rounded-2xl p-12 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h3>
            <p className="text-xl text-gray-600 leading-relaxed">
              "To revolutionize the real estate experience by combining traditional expertise 
              with innovative technology, ensuring every client achieves their property goals 
              with confidence and peace of mind."
            </p>
            <div className="mt-6 text-blue-600 font-semibold">
              - The RealShed Team
            </div>
          </div>
        </div>
      </div>
    </motion.section>
    
    </div>
  );
};

export default About1;