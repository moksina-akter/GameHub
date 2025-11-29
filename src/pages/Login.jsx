import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { auth } from "../firebase/firebase.config";
import {
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { toast } from "react-toastify";

const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [show, setShow] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const emailRef = useRef();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    signInWithEmailAndPassword(auth, email, password)
      .then((res) => {
        toast.success("Logged in!");
        e.target.reset();
        console.log(res);
      })
      .catch((err) => toast.error(err.message));
  };

  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then(() => navigate("/profile"))
      .catch((err) => toast.error(err.message));
  };

  const handleSignout = () => {
    signOut(auth)
      .then(() => {
        toast.success("LogOut successful");
      })
      .catch((e) => toast.error(e.message));
  };
  const handleForgetPassword = () => {
    const email = emailRef.current?.value;

    navigate("/forgot-password", { state: { email } });
  };
  return (
    <div className="card bg-base-100 mx-auto my-8 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold text-purple-900">
          {user ? "" : "Login Now!"}
        </h1>
        <div>
          {user ? (
            <Link to="/profile" className="text-center space-y-3">
              <img
                className="h-20 w-20 rounded-full mx-auto"
                src={user?.photoURL || "https://via.placeholder.com/88"}
                alt=""
              />
              <h2 className="text-center text-xl font-semibold">
                {user?.displayName}
              </h2>
              <p className="text-gray-700">{user?.email}</p>
              <button
                onClick={handleSignout}
                className="btn bg-[#693382] w-full text-[#efd8ed] mt-3"
              >
                Logout
              </button>
            </Link>
          ) : (
            <form onSubmit={handleLogin}>
              <fieldset>
                <label className="label">Email</label>
                <input
                  type="email"
                  name="email"
                  ref={emailRef}
                  className="input border-[#693382]"
                  placeholder="Email"
                />
                <div className="relative mt-2">
                  <label className="label">Password</label>
                  <input
                    type={show ? "text" : "password"}
                    name="password"
                    className="input border-[#693382]"
                    placeholder="Password"
                  />
                  <span
                    onClick={() => setShow(!show)}
                    className="absolute right-6 top-9 cursor-pointer z-50"
                  >
                    {show ? <FaEye /> : <IoEyeOff />}
                  </span>
                </div>
                <div className="mt-2">
                  <button
                    type="button"
                    onClick={handleForgetPassword}
                    className="link link-hover "
                  >
                    Forgot password?
                  </button>
                </div>
                <button className="btn cursor-pointer bg-[#693382] text-[#efd8ed] mt-4 w-full">
                  Login
                </button>
              </fieldset>

              <div className="flex items-center justify-center gap-2 my-2">
                <div className="h-px w-16 bg-black/50"></div>
                <span className="text-lg text-black">or</span>
                <div className="h-px w-16 bg-black/50"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="btn border-purple-900 flex items-center justify-center gap-3 bg-white text-gray-800 px-5 py-2 rounded-lg w-full font-semibold hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <img
                  src="https://www.svgrepo.com/show/475656/google-color.svg"
                  alt="google"
                  className="w-5 h-5"
                />
                Continue with Google
              </button>

              <p className="py-1">
                Don't have an Account? Please{" "}
                <Link
                  to="/register"
                  className="text-blue-700 hover:text-blue-900 font-bold underline"
                >
                  Register
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
