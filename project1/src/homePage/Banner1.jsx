import React from "react";

const Banner1 = () => {
  return (
    <div className="container mx-auto my-8 md:my-12 px-4">
      <div className="relative overflow-hidden rounded-xl shadow-lg">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1772&q=80"
          alt="World of crystal clear sound"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 h-full flex items-center px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-10 sm:py-12">
          <div className="text-white max-w-xs sm:max-w-sm md:max-w-md">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl 
                           text-inter leading-tight mb-3 sm:mb-4 capitalize">
              Dive into a <br/>
              world of crystal <br/>
              clear sound
            </h2>
            <button
              className="px-4 py-2 md:px-6 md:py-3 bg-white 
                             hover:bg-amber-50 text-blue-500 font-semibold rounded-md 
                               transition-colors duration-300 text-sm sm:text-xl uppercase mt-8"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner1;
