import React from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useState } from "react";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";

const googleProvider = new GoogleAuthProvider();

const Register = () => {
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = () => {
    signInWithPopup(auth, googleProvider)
      .then((res) => {
        toast.success("Logged in with Google!", res);
        navigate("/profile");
      })
      .catch((err) => {
        toast.error(err.message);
      });
  };

  const handleRegister = (e) => {
    e.preventDefault();

    const name = e.target.name?.value;
    const email = e.target.email?.value;
    const photo = e.target.photo?.value;
    const password = e.target.password?.value;

    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{6,}$/;

    if (!passwordPattern.test(password)) {
      toast.error(
        "Password must have uppercase, lowercase, a digit, and at least 6 characters!"
      );
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((res) => {
        const user = res.user;
        e.target.reset;

        updateProfile(user, {
          displayName: name,
          photoURL: photo,
        })
          .then(() => {
            toast.success("Register successful! Welcome " + name);
            navigate("/login");
          })
          .catch((err) => console.error("Profile update error:", err));
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="card bg-base-100 mx-auto my-8 w-full max-w-sm shrink-0 shadow-2xl">
      <title>Register</title>
      <div className="card-body">
        <h1 className="text-3xl font-bold text-purple-900">Register Now!</h1>
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input border-purple-900"
              placeholder="Name"
              required
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input border-purple-900"
              placeholder="Email"
              required
            />
            <label className="label">PhotoURL</label>
            <input
              type="text"
              name="photo"
              className="input border-purple-900"
              placeholder="Photo URL"
              required
            />
            <div className="relative">
              <label className="label">Password</label>
              <input
                type={show ? "text" : "password"}
                name="password"
                className="input border-purple-900"
                placeholder="Password"
                required
              />
              <span
                onClick={() => setShow(!show)}
                className="absolute right-6 top-8 cursor-pointer z-50"
              >
                {show ? <FaEye /> : <IoEyeOff />}
              </span>
            </div>

            <button className="btn cursor-pointer bg-[#693382] text-[#efd8ed] mt-4 w-full">
              Register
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

          <p className="py-1 text-center">
            Already have an Account? Please{" "}
            <Link
              to="/login"
              className="text-blue-700 hover:text-blue-900 font-bold underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
