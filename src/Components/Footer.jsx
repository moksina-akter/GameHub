// const Footer = () => {
//   return (
//     <footer className="bg-[#693382] text-white p-8 mt-10">
//       <div className="max-w-6xl mx-auto flex justify-center items-center gap-6">
//         <div className="">
//           <h2 className="text-3xl pb-3 text-center font-bold">GameHub</h2>
//           <nav className="flex flex-col md:flex-row gap-4 text-lg">
//             <a href="/" className="hover:text-pink-400 transition-colors">
//               Home
//             </a>
//             <a href="/games" className="hover:text-pink-400 transition-colors">
//               Games
//             </a>
//             <a href="/about" className="hover:text-pink-400 transition-colors">
//               About Us
//             </a>
//           </nav>
//         </div>
//       </div>

//       <div className="mt-8 text-center text-gray-300">
//         <p>© {new Date().getFullYear()} GameHub. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import React from "react";
import logo from "../assets/logo-removebg-preview.png"; // তোমার logo path
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#693382] text-white py-4 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 md:items-start">
        <div className="flex flex-col md:justify-start  md:items-start">
          <img
            to="/"
            src={logo}
            alt="GameHub Logo"
            className="md:w-40 w-auto flex md:justify-start object-cover md:items-start md:-mb-3 md:-ml-10 h-20 mb-3"
          />
          <p className="text-gray-300 text-center md:text-left">
            GameHub is your ultimate destination <br />
            to explore the latest and <br /> most popular games worldwide.
          </p>

          {/* Social Links */}
          <div className="flex justify-center items-center gap-4 mt-4">
            <a
              href="https://www.facebook.com/moksinaakter12?rdid=67b9Tc4mDIlCRDY1&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BRZWGnpQ4%2F#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              <FaFacebookF size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/moksina-akter/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              <FaLinkedinIn size={20} />
            </a>
            <a
              href="https://github.com/moksina-akter"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400 transition-colors"
            >
              <FaGithub size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <nav className="flex flex-col gap-2 text-gray-200">
            <a href="/" className="hover:text-pink-400 transition-colors">
              Home
            </a>
            <a href="/games" className="hover:text-pink-400 transition-colors">
              Games
            </a>
            <a href="/about" className="hover:text-pink-400 transition-colors">
              About Us
            </a>
            <a href="/blog" className="hover:text-pink-400 transition-colors">
              Blog
            </a>
            <a
              href="/contact"
              className="hover:text-pink-400 transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <p className="text-gray-200">Email: support@gamehub.com</p>
          <p className="text-gray-200">Phone: +880 123 456 789</p>
          <p className="text-gray-200 mt-2">Dhaka, Bangladesh</p>
        </div>
      </div>

      {/* Copyright */}
      {/* <div className="mt-10 text-center text-gray-300">
        <p>© {new Date().getFullYear()} GameHub. All rights reserved.</p>
      </div> */}
    </footer>
  );
};

export default Footer;
