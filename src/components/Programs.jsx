import React from "react";
import {
  FaLaptopCode,
  FaCogs,
  FaBuilding,
  FaBolt,
  FaSatellite,
  FaPlane,
} from "react-icons/fa";

const Programs = () => {
  const programs = [
    {
      title: "Computer Science Engineering",
      description:
        "Dive into the world of algorithms, AI, and cutting-edge software development. Build solutions for tomorrow.",
      icon: <FaLaptopCode />,
    },
    {
      title: "Mechanical Engineering",
      description:
        "Explore the science of machines, thermodynamics, and design to create innovative mechanical systems.",
      icon: <FaCogs />,
    },
    {
      title: "Civil Engineering",
      description:
        "Shape the future of infrastructure with expertise in construction, structural analysis, and urban planning.",
      icon: <FaBuilding />,
    },
    {
      title: "Electrical Engineering",
      description:
        "Master the principles of electricity, electronics, and power systems driving global technology.",
      icon: <FaBolt />,
    },
    {
      title: "Electronics & Communication Engineering",
      description:
        "Design and innovate communication systems, semiconductors, and embedded technologies for a connected world.",
      icon: <FaSatellite />,
    },
    {
      title: "Aerospace Engineering",
      description:
        "Soar into aerodynamics, propulsion, and aircraft design with a focus on the skies and beyond.",
      icon: <FaPlane />,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Our Programs
          </h2>
          <p className="text-gray-600 text-lg">
            Explore our diverse range of engineering disciplines.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-md p-6 flex items-start gap-4 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Icon */}
              <div className="text-5xl text-indigo-600 transition-colors duration-300 group-hover:text-indigo-700">
                {program.icon}
              </div>

              <div>
                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-2 transition-colors duration-300 group-hover:text-indigo-700">
                  {program.title}
                </h3>

                {/* Description (hidden until hover) */}
                <p className="text-gray-600 mb-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {program.description}
                </p>

                {/* Button (hidden until hover) */}
                <a
                  href="#"
                  aria-label={`Learn more about ${program.title}`}
                  className="inline-block px-5 py-2 bg-indigo-600 text-white rounded-md font-medium opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-indigo-700"
                >
                  Learn More
                </a>
              </div>

              {/* Glow Border */}
              <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-indigo-400 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;

