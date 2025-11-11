import React from "react";
import heroImg from "../assets/images/Hero.webp";

const HeroSection = ({ onShopClick = () => {} }) => {
  return (
    <section className="relative w-full h-[80vh] bg-gradient-to-br from-pink-50 via-white to-pink-100 flex items-center justify-center overflow-hidden">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        <div className="md:w-1/2 space-y-6 animate-fadeInLeft">
          <h1 className="text-4xl md:text-5xl font-extrabold text-pink-700 leading-tight">
            Connect, Search & Shop <br /> All Pakistani Brands
          </h1>
          <p className="text-gray-600 text-lg">
            Explore stitched, unstitched, dresses, tops, and accessories from
            top Pakistani women’s brands in one place.
          </p>

          <button
            onClick={onShopClick}
            className="bg-pink-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-pink-500 transition"
          >
            Shop Now
          </button>
        </div>

        <div className="md:w-1/2 mt-10 md:mt-0 relative hidden md:block">
          <img
            src={heroImg}
            alt="Hero"
            className="rounded-xl shadow-2xl hover:scale-105 transition-transform duration-500 transform"
          />
        </div>
      </div>

      <svg
        className="absolute right-10 bottom-10 w-48 opacity-30 animate-blob"
        viewBox="0 0 200 200"
      >
        <path
          fill="#FDE68A"
          d="M40.3,-57.8C52.6,-50.7,64.7,-41.3,68.4,-29.7C72.1,-18.1,67.3,-4.5,60.2,7.8C53.1,20.1,43.6,30.9,33,39.8C22.3,48.6,11.2,55.4,-1.1,57.4C-13.5,59.4,-27,56.6,-36.8,48.9C-46.6,41.2,-52.7,28.6,-57.2,14.9C-61.7,1.2,-64.6,-13.6,-59.2,-25.9C-53.8,-38.2,-40.1,-47,-26.3,-53.2C-12.5,-59.3,1.6,-62,14.8,-60.6C28,-59.2,40.3,-53,40.3,-57.8Z"
          transform="translate(100 100)"
        />
      </svg>
    </section>
  );
};

export default HeroSection;
