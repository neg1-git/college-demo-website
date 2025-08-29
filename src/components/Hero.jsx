import React from "react";
import campusImg from "../assets/image.png"; // replace with your campus image path

const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center">
      {/* Background image */}
      <img
        src={campusImg}
        alt="PEC University Campus"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />

      {/* Amber overlay for style */}
      <div className="absolute inset-0 bg-blue-900/40"></div>

      {/* Content on top */}
      <div className="relative z-10 max-w-4xl px-6 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight sm:leading-snug">
          Welcome to PEC University
        </h1>
        <p className="text-white text-lg sm:text-xl mb-6">
          Empowering the next generation of engineers and innovators.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6 sm:gap-4">
          <a
            href="#apply"
            aria-label="Apply Now"
            className="px-6 py-3 sm:px-8 sm:py-4 bg-blue-600 text-white font-medium rounded-md shadow hover:bg-blue-700 hover:scale-105 transition-all duration-200"
          >
            Apply Now
          </a>
          <a
            href="#programs"
            aria-label="Explore Programs"
            className="px-6 py-3 sm:px-8 sm:py-4 border border-blue-600 text-blue-600 font-medium rounded-md hover:bg-blue-50 hover:scale-105 transition-all duration-200"
          >
            Explore Programs
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

