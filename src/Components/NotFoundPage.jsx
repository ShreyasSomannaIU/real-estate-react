import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";
import { assets } from "../assets/assets";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white px-4">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-6xl font-extrabold mb-4 text-red-600 dark:text-red-500">
          404 
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
          Oops! Page not found.
        </h2>
        <p className="mb-6 text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back home!
        </p>
        <Link
          to={"/"}
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-xl transition-all duration-300 shadow-lg"
        >
          <FaArrowLeft /> Go Back Home
        </Link>
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-10 max-w-xs md:max-w-md"
      >
        <img
          src={assets.Fournotfour}
          alt="404 illustration"
          className="w-full"
        />
      </motion.div>
    </div>
  );
}
