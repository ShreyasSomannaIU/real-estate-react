import React from "react";
import { assets } from "../assets/assets";
import Footer from "./Footer";
import Navbar from "./Navbar";
import { Link } from "react-router-dom";

const Card = () => {
  return (
    <div>
      <Navbar/>
    <div className="bg-white">
    <div className="grid grid-cols-3 gap-4 mx-30">
        
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>

      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Modern Luxury Villa</h3>
        <p className="text-gray-500 text-sm">Beverely Hills, Los Angelos</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$2,850,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 5</span>
          <span>🛁 4</span>
          <span>📐 4,200 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>


{/* 2 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card2} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Downtown Penthouse</h3>
        <p className="text-gray-500 text-sm">Manhattan, New York City</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,200,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 3</span>
          <span>🛁 3</span>
          <span>📐 2,800 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 3 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card3} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Waterfront Estate</h3>
        <p className="text-gray-500 text-sm">Miami Beach, Florida</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 6</span>
          <span>🛁 5</span>
          <span>📐 5,500 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 4 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card4} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Contemporary Townhouse</h3>
        <p className="text-gray-500 text-sm">San Francisco, Las Vegas</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 3</span>
          <span>📐 3,200 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 5 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card5} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Garden View Apartment</h3>
        <p className="text-gray-500 text-sm">Seattle, San Fransico</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$850,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 2</span>
          <span>🛁 2</span>
          <span>📐 1,400 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 6 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card6} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Suburban Family Home</h3>
        <p className="text-gray-500 text-sm">Austin, Texas</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$650,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 3</span>
          <span>📐 2,900 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 7 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card7} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Skyline View Apartment</h3>
        <p className="text-gray-500 text-sm">Chicago, IL</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$780,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 2</span>
          <span>🛁 2</span>
          <span>📐 1,200 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>

      </div>
    </div>
{/* 8 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card8} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Estate</h3>
        <p className="text-gray-500 text-sm">Lake Tahoe, New York City</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$6,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 7</span>
          <span>🛁 6</span>
          <span>📐 6,200 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 9 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card9} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Sky High Penthouse</h3>
        <p className="text-gray-500 text-sm">LOS Angeles</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 4</span>
          <span>📐 3,500 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 10 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card10} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Sky High Penthouse</h3>
        <p className="text-gray-500 text-sm">Chicago, IL</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 4</span>
          <span>📐 3,500 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 11 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card11} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Sky High Penthouse</h3>
        <p className="text-gray-500 text-sm">Chicago, IL</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 4</span>
          <span>📐 3,500 sqft</span>
        </div>

        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
{/* 12 */}
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg bg-white">
      <div className="relative">
        <img className="w-full h-56 object-cover" src={assets.card12} alt="Sky High Penthouse"/>
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-md font-semibold">Penthouse</span>

        <div className="absolute top-3 right-3 flex gap-2">
          <button className="bg-white p-2 rounded-full shadow">❤️</button>
        </div>
      </div>
      
      <div className="px-5 py-4">
        <h3 className="text-lg font-semibold text-gray-800">Sky High Penthouse</h3>
        <p className="text-gray-500 text-sm">Chicago, IL</p>
        <p className="text-blue-600 text-xl font-bold mt-2">$3,500,000</p>

        <div className="flex justify-between text-sm text-gray-600 mt-3">
          <span>🛏 4</span>
          <span>🛁 4</span>
          <span>📐 3,500 sqft</span>
        </div>
        <Link to={'/Details'}><button className="mt-4 w-full bg-blue-600 text-white py-5 rounded-lg hover:bg-blue-700 transition">Buy</button></Link>
      </div>
    </div>
</div>
    </div>
    <Footer/>
    </div>
  );
};

export default Card;
