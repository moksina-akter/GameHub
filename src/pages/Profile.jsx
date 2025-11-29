import React, { useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import { updateProfile } from "firebase/auth";

const Profile = () => {
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [preview, setPreview] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    if (auth.currentUser) {
      const user = auth.currentUser;
      setEmail(user.email || "");
      setName(user.displayName || "");
      setPhoto(user.photoURL || "");
      setPreview(user.photoURL || "");
    }
  }, []);

  const handleUpdate = (e) => {
    e.preventDefault();

    if (auth.currentUser) {
      updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photo,
      })
        .then(() => {
          alert("Profile updated successfully!");
        })
        .catch((err) => console.error("Profile update error:", err));
    }
  };

  return (
    <div className=" flex items-center justify-center p-6">
      <title>My Profile</title>
      <div className="rounded-xl h-96 w-96 shadow-lg bg-white p-8 text-center">
        <div className="w-24 h-24 mx-auto rounded-full border-2 border-purple-800 mb-6 overflow-hidden bg-[#efd8ed] flex items-center justify-center">
          {preview ? (
            <div className="flex flex-col justify-center items-center">
              <img
                src={preview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <span className="text-purple-600 text-sm">No photo</span>
          )}
        </div>
        <h1 onClick={(e) => setEmail(e.target.value)} className="pb-3">
          {email}
        </h1>
        <form onSubmit={handleUpdate} className="space-y-4">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-purple-900 p-3 text-gray-700 rounded-lg"
            required
          />
          <input
            type="text"
            placeholder="Enter Photo URL"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
            className="w-full border border-purple-900 p-3 text-gray-700 rounded-lg"
            required
          />
          <button
            type="submit"
            className="w-full bg-[#693382] text-white font-semibold py-3 rounded-lg shadow-md hover:bg-[#58286a] transition"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
