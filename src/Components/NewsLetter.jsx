import React from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for subscribing!");
  };

  return (
    <section className="bg-base-200 py-16 px-4 rounded-xl my-10 text-center">
      <div className="max-w-2xl mx-auto space-y-6">
        <motion.h2
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-3xl md:text-4xl font-bold text-purple-900"
        >
          Play smarter in just 5 minutes
        </motion.h2>

        <motion.p
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-gray-600 text-lg"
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
            className="input text-gray-600 input-bordered border-purple-900 border-2 w-full sm:w-2/3"
            required
          />
          <button type="submit" className="btn bg-[#693382] text-[#efd8ed]">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
