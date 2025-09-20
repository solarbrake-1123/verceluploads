import React from "react";

const Banner2 = () => {
  return (
    <div className="container mx-auto px-6 my-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="aspect-[2/1.1] flex items-center justify-center overflow-hidden relative">
          <img
            src="/banner3.jpg"
            alt="Banner 1"
            className="w-full h-full object-cover absolute"
          />
        </div>

        <div className="aspect-[2/1.1] flex items-center gap-6 overflow-hidden relative font-inter">
          <img
            src="/banner4.jpg"
            alt="Banner 2"
            className="w-full h-full object-cover absolute"
          />
          <div className="relative z-10 rounded-lg text-blue-900 space-y-4 sm:space-y-6 md:space-y-8 pl-6 sm:pl-8 md:pl-12">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">
              Cozy Comfort for
              <br />
              Little Ones!
            </h1>
            <button className="bg-white px-4 py-2 rounded-sm font-bold text-lg 
                               shadow-even-md cursor-pointer hover:bg-gray-200">
              Shop Baby Essentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner2;
