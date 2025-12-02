import { Link } from "react-router";
import { motion } from "framer-motion";

const ErrorPage = () => {
  return (
    <div className=" flex items-center justify-center py-4  px-4">
      <title>404 - Page Not Found</title>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white/40 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center border border-white/30"
      >
        <motion.img
          src="https://i.ibb.co.com/C5j6Zy5K/images-2.jpg"
          alt="Error Illustration"
          className="w-40 mx-auto mb-6 rounded-full"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.h1
          className="text-4xl font-extrabold text-purple-800 drop-shadow mb-3"
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          404
        </motion.h1>

        <h2 className="text-2xl font-semibold text-purple-900 mb-3">
          Oops! Page Not Found
        </h2>

        <p className="text-gray-700 mb-8 leading-relaxed px-4">
          The page you're looking for doesn't exist, has been moved, or might be
          temporarily unavailable.
        </p>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/"
            className="px-6 py-3 rounded-xl bg-purple-700 text-white font-semibold shadow-lg hover:bg-purple-800 transition-all duration-300"
          >
            Go Back Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ErrorPage;
