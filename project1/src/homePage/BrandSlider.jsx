// BrandSlider.jsx
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const BrandSlider = ({ id, sectionTitle }) => {
  // Static data for brands (only images)
  const brands = [
    {
      id: 1,
      image:
        "https://logos-world.net/wp-content/uploads/2020/04/Apple-Logo.png",
    },
    {
      id: 2,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
    {
      id: 3,
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png",
    },
  ];

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div className="">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-green-600">{sectionTitle}</h1>
          <div className="text-green-600 flex justify-center items-center space-x-2 hover:text-green-700 transition-colors cursor-pointer">
            <span>View All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={2}
            navigation={{
              nextEl: `.swiper-button-next.swiper-${id}`,
              prevEl: `.swiper-button-prev.swiper-${id}`,
            }}
            breakpoints={{
              640: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
              1280: {
                slidesPerView: 5,
              },
              1536: {
                slidesPerView: 7,
              },
            }}
            className="swiper-container "
          >
            {brands.map((brand) => (
              <SwiperSlide key={brand.id} className="flex justify-between py-8">
                <div
                  className="bg-white p-4 rounded-xl w-full transition-transform  
                             duration-300 hover:scale-102 border border-gray-200
                             flex items-center justify-center shadow-even-md"
                >
                  <div className="relative">
                    <img
                      src={brand.image}
                      alt={`Brand ${brand.id}`}
                      className="h-20 object-contain"
                    />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <div
            className={`swiper-button-prev swiper-${id} absolute left-0 bottom-1/2
                          z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleLeft} className="text-white" />
          </div>
          <div
            className={`swiper-button-next swiper-${id} absolute  right-0 bottom-1/2 
                          z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleRight} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSlider;
