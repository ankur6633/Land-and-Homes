import React from "react";
import Header from "./Header";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

const About = () => {
  const navigate = useNavigate();
  return (
    <div className="h-full">
      <Header />
      <div className="w-full min-h-[70vh] flex flex-col px-10  bg-gray-50">
        {/* Heading */}
        <h2 className="text-2xl font-bold mb-4">About Us</h2>

        {/* Paragraph */}
        <p className="text-gray-800 max-w-2xl mb-10">Land and Homes</p>

        {/* Mission & Vision Boxes */}
        <div className="flex flex-col md:flex-row gap-6 w-full">
          {/* Mission */}
          <div className="flex-1 bg-white shadow-md rounded-lg p-4 border">
            <h3 className="font-semibold mb-2">Our Mission</h3>
            <p className="text-gray-600 text-xs">
              To create exceptional web experiences using cutting-edge
              technologies.
            </p>
          </div>

          {/* Vision */}
          <div className="flex-1 bg-white shadow-md rounded-lg p-4 border">
            <h3 className="font-semibold mb-2">Our Vision</h3>
            <p className="text-gray-600 text-xs">
              To revolutionize web development through innovation and best
              practices.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
