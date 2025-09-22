import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Login = () => {
  return (
    <div>
      <Navbar/>
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form className="space-y-4">
        <input type="email" placeholder="Email" required className="w-full p-2 border rounded" />
        <input type="password" placeholder="Password" required className="w-full p-2 border rounded" />
        <Link to={'/'}><button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button></Link>
      </form>
    </div>
    <Footer/>
    </div>
  );
};

export default Login;
