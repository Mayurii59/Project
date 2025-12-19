import React from "react";
import backgroundImg from "../../assets/backgroundCopy.png";
import Navbar from "../navbar/Navbar";
import Hero from "../hero/Hero";
import Projects from "../projects/Projects";
import Client from "../client/Client";
import Contact from "../contact/Contact";
import Newsletter from "../newsletter/Newsletter";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-100 max-w-screen overflow-x-hidden mt-10">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative flex items-center justify-start min-h-[60vh] bg-cover bg-center pt-4"
        style={{ backgroundImage: `url(${backgroundImg})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* Text Content */}
        <div className="relative text-left text-white px-6 md:px-20 lg:px-32">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 drop-shadow-lg mt-20">
            Consultation, Design, & Marketing
          </h1>
          <p className="text-lg md:text-2xl lg:text-3xl">
            Expert real estate services tailored to your needs.
          </p>
        </div>
      </div>

      {/* Other Sections */}

      <Hero />
      <Projects />
      <Client />
      <Contact />
      <Newsletter />
    </div>
  );
};

export default Home;
