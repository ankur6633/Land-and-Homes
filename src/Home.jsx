// Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, CircleUser } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="">
      {/* Header */}
      <div>
        <Header/>
      </div>
      <div className="px-9  ">
        <div
          className="w-full aspect-[16/6.5] bg-cover bg-center flex flex-col rounded-3xl"
          style={{
            backgroundImage: "url('/Images/realestateHomebg.png')", // put image in public/Images
          }}
        >
          {/* Main Section */}
          <section className="flex flex-1 ">
            <div className="p-8 md:p-12 w-full text-center md:text-left">
              <div className="h-1/2">
                <h1 className="text-3 xl md:text-4xl font-bold text-[#0A2E1F] leading-tight">
                  Find your dream <br></br> home,{" "}
                  <span className="text-[#1DB954]">effortlessly.</span>
                </h1>
                <p className="text-gray-600 mt-4">
                  We provide a complete service for the sale, purchase,<br></br>{" "}
                  or rental of real estate.
                </p>
              </div>
              <div className="h-1/2">
                {/* Tabs */}
                <div className="flex">
                  <button className="px-6 py-2 bg-[#ffff] text-gray-700 font-medium rounded-t-2xl">
                    Rent
                  </button>
                  <button className="px-6 py-2 text-gray-600 font-medium">
                    Buy
                  </button>
                </div>
                {/* Search Box */}
                <div className="bg-white rounded-b-2xl rounded-tr-2xl p-2 shadow flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-3">
                  {/* Dropdown */}
                  <select className="border rounded-xl px-6 py-2 text-gray-500">
                    <option>Select City</option>
                  </select>

                  {/* Input */}
                  <input
                    type="text"
                    placeholder="Search e.g. '4 BHK in Indiranagar'"
                    className="flex-1 px-4 py-2"
                  />

                  {/* Search Icon */}
                  <button className="bg-[#1DB954] text-white p-3 rounded-2xl">
                    <Search size={20} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
        <Footer/>
      </div>
    </div>
  );
}
