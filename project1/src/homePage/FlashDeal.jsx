// ProductSlider.jsx
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faAngleRight,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Timer from "@/components/common/Timer";

const FlashDeal = ({ id, sectionTitle, description }) => {
  const products = [
    {
      id: 1,
      name: "Notebook Laptops",
      image:
        "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      originalPrice: 419.0,
      discountPrice: 377.1,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      originalPrice: 199.0,
      discountPrice: 149.99,
    },
    {
      id: 3,
      name: "Smart Watch",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=799&q=80",
      originalPrice: 259.0,
      discountPrice: 199.99,
    },
    {
      id: 4,
      name: "DSLR Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80",
      originalPrice: 899.0,
      discountPrice: 749.99,
    },
    {
      id: 5,
      name: "Gaming Console",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=415&q=80",
      originalPrice: 499.0,
      discountPrice: 399.99,
    },
    {
      id: 6,
      name: "DSLR Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80",
      originalPrice: 899.0,
      discountPrice: 749.99,
    },
    {
      id: 7,
      name: "Gaming Console",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=415&q=80",
      originalPrice: 499.0,
      discountPrice: 399.99,
    },
  ];

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div className="bg-white shadow-even-lg py-10 px-4 rounded-2xl">
        <div className="flex items-center justify-between px-4 mb-6">
          <div className="space-y-2 mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-green-600">{sectionTitle}</h1>
            <p className="text-slate-900/50 text-lg">
              {description}
            </p>
          </div>
          <div className="text-green-600 flex justify-center items-center space-x-2 hover:text-green-700 transition-colors cursor-pointer">
            <span>View All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch gap-6">
          {/* Timer Section */}
          <div className="w-full lg:w-96 flex-shrink-0 flex items-center justify-center">
            <Timer targetDate="2026-01-01T00:00:00" className="text-center" />
          </div>

          {/* Slider Section */}
          <div className="flex-grow relative overflow-hidden">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={4}
              slidesPerView={1}
              navigation={{
                nextEl: `.swiper-button-next.swiper-${id}`,
                prevEl: `.swiper-button-prev.swiper-${id}`,
              }}
              breakpoints={{
                640: {
                  slidesPerView: 2,
                },
                1024: {
                  slidesPerView: 2,
                },
                1280: {
                  slidesPerView: 3,
                },
                1536: {
                  slidesPerView: 4,
                },
              }}
              className="h-full"
            >
              {products.map((product) => (
                <SwiperSlide key={product.id} className="h-auto px-2 py-4">
                  <div className="bg-white p-5 shadow-even-md rounded-xl flex flex-col items-center h-full">
                    <div className="relative w-28 h-28 aspect-square mb-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover border border-gray-200 rounded-xl"
                      />
                    </div>
                    <h3 className="mt-2 text-lg text-slate-900/80 font-semibold text-center">
                      {product.name}
                    </h3>

                    <div className="flex items-center space-x-2 mt-2">
                      <p className="text-xl font-semibold text-green-600">
                        ${product.discountPrice.toFixed(2)}
                      </p>
                      {/* <p className="text-sm text-gray-500 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </p> */}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Custom Navigation Arrows */}
            <div
              className={`swiper-button-prev swiper-${id} absolute left-0 top-1/2 transform 
                            z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
            >
              <FontAwesomeIcon icon={faAngleLeft} className="text-white" />
            </div>
            <div
              className={`swiper-button-next swiper-${id} absolute right-0 top-1/2 transform 
                            z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
            >
              <FontAwesomeIcon icon={faAngleRight} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlashDeal;
