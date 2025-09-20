import React from "react";
import {
  faAward,
  faCreditCard,
  faRotateLeft,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Features = () => {
  return (
    <div className="container mx-auto px-4 font-poppins text-slate-900/80 my-12">
      <div
        className="bg-green-50 rounded-xl shadow-even-lg grid grid-cols-1 sm:grid-cols-2 
                      lg:grid-cols-4 px-6 py-10"
      >
        <div className="relative">
          <div className="px-4 py-8 sm:py-4 flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-even-md">
              <FontAwesomeIcon
                size="2x"
                icon={faTruckFast}
                className="text-green-600"
              />
            </div>
            <p className="text-center">Fast delivery all across the country</p>
          </div>
          <div className="absolute w-2/3 sm:w-px rounded-md h-px sm:h-2/3 bg-slate-300 
                          right-1/2 sm:top-1/2 bottom-0 sm:right-0 translate-x-1/2 sm:-translate-y-1/2"></div>
        </div>
        <div className="relative">
          <div className="px-4 py-8 sm:py-4 flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-even-md">
              <FontAwesomeIcon
                size="2x"
                icon={faCreditCard}
                className="text-green-600"
              />
            </div>
            <p className="text-center">Safe Payment</p>
          </div>
          <div className="absolute block sm:hidden lg:block w-2/3 sm:w-px rounded-md h-px 
                          sm:h-2/3 bg-slate-300 right-1/2 sm:top-1/2 bottom-0 sm:right-0 translate-x-1/2 sm:-translate-y-1/2"></div>
        </div>
        <div className="relative">
          <div className="px-4 py-8 sm:py-4 flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-even-md">
              <FontAwesomeIcon
                size="2x"
                icon={faRotateLeft}
                className="text-green-600"
              />
            </div>
            <p className="text-center">7 Days Return Policy</p>
          </div>
          <div className="absolute w-2/3 sm:w-px rounded-md h-px sm:h-2/3 bg-slate-300 
                          right-1/2 sm:top-1/2 bottom-0 sm:right-0 translate-x-1/2 sm:-translate-y-1/2"></div>
        </div>
        <div>
          <div className="px-4 py-8 sm:py-4 flex flex-col items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-even-md">
              <FontAwesomeIcon
                size="2x"
                icon={faAward}
                className="text-green-600"
              />
            </div>
            <p className="text-center">100% Authentic Products</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
