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
    <div className="bg-[#693382] shadow-md">
      <div className="navbar w-11/12 mx-auto flex justify-between items-center ">
        <div className="flex items-center">
          <div className="dropdown lg:hidden">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-7 w-7"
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

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 p-4 shadow bg-[#693382] rounded-box w-52 space-y-2"
            >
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
              </li>
            </ul>
          </div>

          <Link to="/" className="flex items-center w-50 relative">
            <img
              src={logo}
              alt="Logo"
              className="h-full w-full object-contain  hover:scale-105 transition-transform"
            />
            <h1 className="text-white absolute ml-36 text-2xl font-bold">
              GameHub
            </h1>
          </Link>
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden lg:flex gap-8 ">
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
          </ul>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/profile">
                  <img
                    className="h-10 w-10 rounded-full border-2 border-[#DD88CF] hover:scale-105 transition-transform"
                    src={user?.photoURL || "https://via.placeholder.com/88"}
                    alt="User"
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
              <div className="hidden sm:flex gap-2">
                <Link
                  to="/login"
                  className="btn btn-sm bg-[#FFCFEF] hover:bg-[#DD88CF] hover:text-white text-[#693382] font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-sm bg-[#FFCFEF] hover:bg-[#DD88CF] hover:text-white text-[#693382] font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
