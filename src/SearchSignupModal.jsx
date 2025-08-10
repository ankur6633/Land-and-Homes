import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import buildingImg from "/public/Images/Rectangle.png"; // Replace with your actual image path
import Logo from "/public/Images/Logo.svg";
import { useNavigate } from "react-router-dom";

const SearchSignupModal = () => {
  const [activeTab, setActiveTab] = useState("phone");
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="bg-red-200 rounded-2xl w-[900px] flex relative overflow-hidden">
        <div className="">
          {/* Close Button */}
          <div className="flex justify-between items-center h-15 px-7">
            <img onClick={() => navigate("/")}
              src={Logo}
              alt="Lands & Homes Logo"
              className="w-auto h-10 object-contain"
            />
            <button onClick={() => navigate("/")} className="text-xs text-black">
              <FaTimes />
            </button>
          </div>

          <div className="rounded-2xl w-full max-w-[900px] flex flex-col md:flex-row relative overflow-hidden">
            {/* Left Panel */}
            <div className="w-full md:w-1/2 p-4 md:px-15 flex flex-col justify-center">
              {/* Heading */}
              <h2 className="text-[24px] md:text-[28px] font-bold mb-2 leading-tight text-center">
                Start your search with <br /> us!
              </h2>

              <p className="text-gray-600 text-sm mb-6 text-center">
                Your next space is just a few clicks away. Sign in to
                <br />
                explore exclusive listings— residential, commercial,
                <br />
                and more.
              </p>

              {/* Tab Switch */}
              <div className="flex border rounded-md overflow-hidden mb-6">
                <button
                  onClick={() => setActiveTab("phone")}
                  className={`flex-1 py-2 text-xs font-medium ${
                    activeTab === "phone"
                      ? "bg-teal-900 text-white"
                      : "bg-white text-black"
                  }`}
                >
                  Phone
                </button>
                <button
                  onClick={() => setActiveTab("email")}
                  className={`flex-1 py-2 text-xs font-medium border-l ${
                    activeTab === "email"
                      ? "bg-teal-900 text-white"
                      : "bg-white text-black"
                  }`}
                >
                  Email
                </button>
              </div>

              {/* Phone Input */}
              {activeTab === "phone" && (
                <>
                  <label className="text-xs text-gray-700 mb-1">
                    Enter your phone number
                  </label>
                  <div className="flex items-center border rounded-md overflow-hidden">
                    <span className="px-3 flex items-center border-r">
                      🇮🇳 +91
                    </span>
                    <input
                      type="text"
                      placeholder=""
                      className="flex-1 px-3 py-2 outline-none text-sm"
                    />
                  </div>
                  <button className="mt-4 w-full bg-gray-400 text-white py-2 rounded-md text-sm">
                    Verify Number
                  </button>
                </>
              )}

              {/* Email Input */}
              {activeTab === "email" && (
                <>
                  <label className="text-xs text-gray-700 mb-1">
                    Enter your email address
                  </label>
                  <input
                    type="email"
                    placeholder="example@mail.com"
                    className="w-full border rounded-md px-3 py-2 outline-none text-sm"
                  />
                  <button className="mt-4 w-full bg-gray-400 text-white py-2 rounded-md text-sm">
                    Verify Email ID
                  </button>
                </>
              )}

              {/* Terms */}
              <p className="text-xs text-gray-500 mt-4 text-center md:text-left">
                By proceeding, I accept the{" "}
                <a href="#" className="underline font-semibold">
                  Terms & Conditions (T&Cs)
                </a>{" "}
                and the{" "}
                <a href="#" className="underline font-semibold">
                  Privacy Policy
                </a>
                .
              </p>
            </div>

            {/* Right Panel - Image */}
            <div className="w-1/2 p-5">
              <img
                src={buildingImg}
                alt="Buildings"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchSignupModal;
