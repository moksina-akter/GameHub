import { motion } from "framer-motion";
import bgImage from "../assets/newsletter.jpg"; // replace with your bg image path

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for subscribing!");
  };

  return (
    <section className="relative py-20  rounded-xl overflow-hidden flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover  bg-center z-0"
        style={{
          backgroundImage: `url(${bgImage})`,
          filter: "brightness(0.5)",
        }}
      ></div>
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 to-purple-800/50 z-10 rounded-xl"></div>
      {/* Card Container */}
      <motion.div
        className="relative z-20 bg-white/70 backdrop-blur-md rounded-2xl shadow-xl p-12  text-center space-y-6"
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-purple-900"
        >
          Play smarter in just 5 minutes
        </motion.h2>

        <motion.p
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-700 text-lg"
        >
          Sign up for GameHub and get the latest gaming news, updates, and
          exclusive offers!
        </motion.p>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row justify-center gap-3"
        >
          <input
            type="email"
            placeholder="Enter your email address"
            className="input text-gray-700 input-bordered border-purple-300 border-2 w-full sm:w-2/3 bg-white/80 rounded-lg shadow-sm"
            required
          />
          <button
            type="submit"
            className="btn bg-purple-900 text-white hover:bg-purple-800 rounded-lg"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
};

export default Newsletter;
