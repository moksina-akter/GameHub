// src/pages/Contact.jsx
// import React, { useState } from "react";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Thanks for contacting us! We'll get back to you soon.");
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div className=" bg-base-200 p-10">
//       <h1 className="text-4xl font-bold text-purple-900 mb-6 text-center">
//         📞 Contact GameHub
//       </h1>
//       <p className="text-gray-700 max-w-3xl mx-auto text-center text-lg mb-10">
//         Have questions or feedback? Reach out to us and we'll be happy to assist
//         you.
//       </p>

//       <form
//         onSubmit={handleSubmit}
//         className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-lg flex flex-col gap-4"
//       >
//         <input
//           type="text"
//           placeholder="Your Name"
//           className="input text-gray-500 input-bordered w-full"
//           required
//           value={formData.name}
//           onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//         />
//         <input
//           type="email"
//           placeholder="Your Email"
//           className="input text-gray-500 input-bordered w-full"
//           required
//           value={formData.email}
//           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//         />
//         <textarea
//           placeholder="Your Message"
//           className="textarea text-gray-500 textarea-bordered w-full"
//           required
//           value={formData.message}
//           onChange={(e) =>
//             setFormData({ ...formData, message: e.target.value })
//           }
//         />
//         <button
//           type="submit"
//           className="btn bg-purple-900 text-white hover:bg-purple-800"
//         >
//           Send Message
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Contact;
// src/pages/Contact.jsx
import React from "react";
import { FaFacebook, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className=" bg-gray-50 py-8 px-6">
      <h1
        className="text-3xl font-bold  text-center text-gray-600
 mb-6"
      >
        Contact Us
      </h1>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        <div className="relative p-8 rounded-2xl bg-white/90 backdrop-blur shadow-xl border border-purple-200">
          <div className="absolute top-0 left-0 w-full h-2 rounded-t-2xl"></div>

          <h2 className="text-3xl font-extrabold text-purple-800 flex items-center gap-2">
            <span className="bg-purple-100 p-2 rounded-full shadow-inner">
              <FaEnvelope className="text-purple-700 text-xl" />
            </span>
            Contact Information
          </h2>

          <p className="text-gray-600 mt-3 leading-relaxed">
            Need help, want to collaborate, or have something to share? We’re
            always open to hearing from passionate gamers like you!
          </p>

          {/* CONTACT LIST */}
          <div className="space-y-4 mt-5">
            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-purple-100 rounded-full group-hover:bg-purple-200 transition">
                <FaEnvelope className="text-purple-700 text-xl" />
              </div>
              <p className="text-gray-700 font-medium group-hover:text-purple-700 transition">
                support@gamehub.com
              </p>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition">
                <FaFacebook className="text-blue-700 text-xl" />
              </div>
              <p className="text-gray-700 font-medium group-hover:text-blue-700 transition">
                facebook.com/gamehub
              </p>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="p-3 bg-blue-100 rounded-full group-hover:bg-blue-200 transition">
                <FaLinkedin className="text-blue-800 text-xl" />
              </div>
              <p className="text-gray-700 font-medium group-hover:text-blue-800 transition">
                linkedin.com/company/gamehub
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="bg-white p-8 shadow-xl rounded-xl space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-500 text-gray-500 p-3 rounded-lg"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-500 text-gray-500 p-3 rounded-lg"
          />

          <textarea
            placeholder="Write your message…"
            rows="5"
            className="w-full border border-gray-500 text-gray-500 p-3 rounded-lg"
          ></textarea>

          <button className="w-full py-3 bg-purple-700 hover:bg-purple-800 text-white rounded-lg font-semibold">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
