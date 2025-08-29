import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Volleyball, Music, Code, Building, BookOpen, TreePine } from "lucide-react";

const slides = [
  {
    title: "Sports & Recreation",
    description: "Engage in football, cricket, basketball, and more — promoting fitness and teamwork.",
    icon: <Volleyball className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1508609349937-5ec4ae374ebf", // Football bg
  },
  {
    title: "Cultural Events",
    description: "Experience vibrant cultural festivals, music, dance, and art events year-round.",
    icon: <Music className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4", // Concert bg
  },
  {
    title: "Technical Clubs",
    description: "Join coding clubs, hackathons, and robotics teams to sharpen your technical edge.",
    icon: <Code className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475", // Coding bg
  },
  {
    title: "Modern Hostels",
    description: "Comfortable, safe, and tech-enabled hostels provide a true home on campus.",
    icon: <Building className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85", // Hostel bg
  },
  {
    title: "Library & Learning Spaces",
    description: "Thousands of books, digital resources, and collaborative spaces to fuel learning.",
    icon: <BookOpen className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac", // Library bg
  },
  {
    title: "Green Campus",
    description: "Enjoy serene lawns, tree-lined avenues, and eco-friendly initiatives.",
    icon: <TreePine className="w-10 h-10 text-white drop-shadow-lg" />,
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0", // Greenery bg
  },
];

const CampusLife = () => {
  return (
    <div className="w-full max-w-6xl mx-auto py-12">
      {/* Section Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900">Campus Life</h2>
        <p className="text-gray-600 mt-2 text-lg">
          Experience a vibrant community beyond academics.
        </p>
      </div>

      {/* Swiper Slider */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        spaceBetween={30}
        className="rounded-2xl overflow-hidden shadow-lg"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="relative h-[400px] flex items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

              {/* Content */}
              <div className="relative z-10 max-w-xl px-6 text-white">
                <div className="flex items-center gap-3 mb-4">
                  {slide.icon}
                  <h2 className="text-3xl font-bold">{slide.title}</h2>
                </div>
                <p className="mb-6 text-lg">{slide.description}</p>
                <button className="px-5 py-2 bg-white/20 hover:bg-white/30 transition rounded-full text-sm font-medium backdrop-blur-sm">
                  Explore More
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CampusLife;

