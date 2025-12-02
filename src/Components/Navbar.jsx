// import { Link, NavLink } from "react-router";
// import logo from "../assets/logo-removebg-preview.png";
// import { useEffect, useState } from "react";
// import { auth } from "../firebase/firebase.config";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { toast } from "react-toastify";

// const Navbar = () => {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleLogout = () => {
//     signOut(auth)
//       .then(() => toast.success("Logged out successfully!"))
//       .catch((err) => toast.error(err.message));
//   };

//   return (
//     <div className="bg-[#693382] sticky shadow-md top-0 z-50">
//       <div className="navbar w-11/12 mx-auto flex justify-between items-center ">
//         <div className="flex md:-ml-16 items-center">
//           <div className="dropdown lg:hidden">
//             <div
//               tabIndex={0}
//               role="button"
//               className="btn btn-ghost text-white"
//             >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-7 w-7"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 />
//               </svg>
//             </div>
//             {/* <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content mt-3 p-4 shadow bg-[#693382] rounded-box w-52 space-y-2"
//             >
//               <li>
//                 <NavLink
//                   to="/"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/games"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   Games
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/profile"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   My Profile
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/about"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   About
//                 </NavLink>
//               </li>
//             </ul> */}
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content mt-3 p-4 shadow bg-[#693382] rounded-box w-52 space-y-2"
//             >
//               <li>
//                 <NavLink
//                   to="/"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/games"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   Games
//                 </NavLink>
//               </li>

//               {/* Only show if user is logged in */}
//               {user && (
//                 <li>
//                   <NavLink
//                     to="/profile"
//                     className={({ isActive }) =>
//                       isActive
//                         ? "text-[#DD88CF] font-semibold underline"
//                         : "text-white"
//                     }
//                   >
//                     My Profile
//                   </NavLink>
//                 </li>
//               )}
//               <li>
//                 <NavLink
//                   to="/about"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   About
//                 </NavLink>
//               </li>
//             </ul>
//           </div>

//           {/* <Link to="/" className="flex items-center ">
//             <img
//               src={logo}
//               alt="Logo"
//               className="h-30 w-30 object-contain  hover:scale-105 transition-transform"
//             />
//             <h1 className="text-white text-2xl font-bold">GameHub</h1>
//           </Link> */}
//           {/* <Link to="/" className="flex items-center ">
//             <img
//               src={logo}
//               alt="Logo"
//               className="h-30 w-30 object-contain hover:scale-105 transition-transform"
//             />
//             <h1 className="text-white text-2xl font-bold">GameHub</h1>
//           </Link> */}
//           <Link
//             to="/"
//             className="flex md:justify-between items-center md:relative"
//           >
//             <img
//               src={logo}
//               alt="Logo"
//               className="h-32 w-auto md:h-24 object-contain hover:scale-105 transition-transform"
//             />
//             <h1 className="text-white text-2xl md:text-3xl md:absolute md:ml-36  font-bold">
//               GameHub
//             </h1>
//           </Link>
//         </div>

//         <div className="flex items-center gap-6">
//           <ul className="hidden lg:flex gap-8 ">
//             <li>
//               <NavLink
//                 to="/"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-[#DD88CF] font-semibold underline"
//                     : "text-white hover:text-[#DD88CF]"
//                 }
//               >
//                 Home
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/games"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-[#DD88CF] font-semibold underline"
//                     : "text-white hover:text-[#DD88CF]"
//                 }
//               >
//                 Games
//               </NavLink>
//             </li>
//             {/* <li>
//               <NavLink
//                 to="/profile"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-[#DD88CF] font-semibold underline"
//                     : "text-white hover:text-[#DD88CF]"
//                 }
//               >
//                 My Profile
//               </NavLink>
//             </li> */}
//             {user && (
//               <li>
//                 <NavLink
//                   to="/profile"
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-[#DD88CF] font-semibold underline"
//                       : "text-white"
//                   }
//                 >
//                   My Profile
//                 </NavLink>
//               </li>
//             )}
//             <li>
//               <NavLink
//                 to="/about"
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-[#DD88CF] font-semibold underline"
//                     : "text-white hover:text-[#DD88CF]"
//                 }
//               >
//                 About
//               </NavLink>
//             </li>
//           </ul>

//           <div className="flex items-center gap-3">
//             {user ? (
//               <div className="flex items-center gap-3">
//                 <Link to="/profile">
//                   <img
//                     className="h-10 w-10 rounded-full border-2 border-[#DD88CF] hover:scale-105 transition-transform"
//                     src={user?.photoURL || "https://via.placeholder.com/88"}
//                     alt="User"
//                   />
//                 </Link>
//                 <button
//                   onClick={handleLogout}
//                   className="btn btn-sm bg-[#efd8ed] text-[#693382] font-semibold hover:bg-[#DD88CF] hover:text-white"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="hidden sm:flex gap-2">
//                 <Link
//                   to="/login"
//                   className="btn btn-sm bg-[#FFCFEF] hover:bg-[#DD88CF] hover:text-white text-[#693382] font-semibold"
//                 >
//                   Login
//                 </Link>{" "}
//                 {/* <Link
//                   to="/register"
//                   className="btn btn-sm bg-[#FFCFEF] hover:bg-[#DD88CF] hover:text-white text-[#693382] font-semibold"
//                 >
//                   Register
//                 </Link> */}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

// import { Link, NavLink } from "react-router";
// import logo from "../assets/logo-removebg-preview.png";
// import { useEffect, useState } from "react";
// import { auth } from "../firebase/firebase.config";
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { toast } from "react-toastify";

import { Link, NavLink } from "react-router";
import logo from "../assets/logo-removebg-preview.png";
import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { toast } from "react-toastify";

const Navbar = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth)
      .then(() => toast.success("Logged out successfully!"))
      .catch((err) => toast.error(err.message));
  };

  return (
    <div className="bg-[#693382] sticky top-0 z-50 shadow-md">
      <div className="w-full md:w-11/12 mx-auto flex justify-between items-center py-2 px-4">
        {/* Left: Logo + Hamburger (Mobile) */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex md:-ml-12 items-center">
            <img
              src={logo}
              alt="Logo"
              className="h-10 w-auto md:h-14 object-contain hover:scale-105 transition-transform"
            />
            <h1 className="text-white md:-ml-8 text-xl md:text-2xl font-bold ml-2 ">
              GameHub
            </h1>
          </Link>

          {/* Hamburger Menu - Mobile Only */}
          <div className="lg:hidden dropdown">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-white p-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </div>
            <ul className="menu menu-sm dropdown-content mt-2 p-2 shadow bg-[#693382] rounded-box w-40 space-y-2">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#DD88CF] font-semibold underline"
                      : "text-white"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/games"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#DD88CF] font-semibold underline"
                      : "text-white"
                  }
                >
                  Games
                </NavLink>
              </li>
              {user && (
                <li>
                  <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                      isActive
                        ? "text-[#DD88CF] font-semibold underline"
                        : "text-white"
                    }
                  >
                    My Profile
                  </NavLink>
                </li>
              )}
              <li>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#DD88CF] font-semibold underline"
                      : "text-white"
                  }
                >
                  About
                </NavLink>
              </li>{" "}
              <li>
                <NavLink
                  to="/blog"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#DD88CF] font-semibold underline"
                      : "text-white hover:text-[#DD88CF]"
                  }
                >
                  Blog
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className={({ isActive }) =>
                    isActive
                      ? "text-[#DD88CF] font-semibold underline"
                      : "text-white hover:text-[#DD88CF]"
                  }
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 ml-6">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DD88CF] font-semibold underline"
                  : "text-white hover:text-[#DD88CF]"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/games"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DD88CF] font-semibold underline"
                  : "text-white hover:text-[#DD88CF]"
              }
            >
              Games
            </NavLink>
          </li>
          {user && (
            <li>
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  isActive
                    ? "text-[#DD88CF] font-semibold underline"
                    : "text-white hover:text-[#DD88CF]"
                }
              >
                My Profile
              </NavLink>
            </li>
          )}
          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DD88CF] font-semibold underline"
                  : "text-white hover:text-[#DD88CF]"
              }
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DD88CF] font-semibold underline"
                  : "text-white hover:text-[#DD88CF]"
              }
            >
              Blog
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-[#DD88CF] font-semibold underline"
                  : "text-white hover:text-[#DD88CF]"
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
        {/* Right: Auth Buttons / User */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/profile">
                <img
                  src={user?.photoURL || "https://via.placeholder.com/88"}
                  alt="User"
                  className="h-8 w-8 md:h-10 md:w-10 rounded-full border-2 border-[#DD88CF] hover:scale-105 transition-transform"
                />
              </Link>
              <button
                onClick={handleLogout}
                className="btn btn-sm bg-[#efd8ed] text-[#693382] font-semibold hover:bg-[#DD88CF] hover:text-white"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="btn btn-sm bg-[#FFCFEF] hover:bg-[#DD88CF] hover:text-white text-[#693382] font-semibold"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
