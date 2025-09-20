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

const ProductSlider3 = ({ id, sectionTitle }) => {
  // Static data for products
  const products = [
    {
      id: 1,
      name: "Notebook Laptops",
      image:
        "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      originalPrice: 419.0,
      discountPrice: 377.1,
      rating: 5,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      originalPrice: 199.0,
      discountPrice: 149.99,
      rating: 4,
    },
    {
      id: 3,
      name: "Smart Watch",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=799&q=80",
      originalPrice: 259.0,
      discountPrice: 199.99,
      rating: 5,
    },
    {
      id: 4,
      name: "DSLR Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80",
      originalPrice: 899.0,
      discountPrice: 749.99,
      rating: 4,
    },
    {
      id: 5,
      name: "Gaming Console",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=415&q=80",
      originalPrice: 499.0,
      discountPrice: 399.99,
      rating: 5,
    },
    {
      id: 6,
      name: "DSLR Camera",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=464&q=80",
      originalPrice: 899.0,
      discountPrice: 749.99,
      rating: 4,
    },
    {
      id: 7,
      name: "Gaming Console",
      image:
        "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=415&q=80",
      originalPrice: 499.0,
      discountPrice: 399.99,
      rating: 5,
    },
  ];

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div className="bg-white shadow-even-lg py-10 px-4 rounded-2xl">
        <div className="flex items-center justify-between px-4">
          <h1 className="text-3xl font-bold text-green-600">{sectionTitle}</h1>
          <div className="text-green-600 flex justify-center items-center space-x-2 hover:text-green-700 transition-colors cursor-pointer">
            <span>View All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>
        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={4}
            slidesPerView={1}
            navigation={{
              nextEl: `.swiper-button-next.swiper-${id}`,
              prevEl: `.swiper-button-prev.swiper-${id}`,
            }}
            pagination={{
              clickable: true,
              el: `.swiper-pagination.swiper-${id}`,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 4,
              },
              1536: {
                slidesPerView: 6,
              },
            }}
            className="swiper-container px-4"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id} className="flex py-10 px-8">
                <div className="">
                  <div className="relative">
                    <div className="absolute bg-green-700 px-2 py-0.5 top-2 left-2 rounded-sm">
                      <span className="text-sm text-white font-bold">
                        -
                        {(
                          ((product.originalPrice - product.discountPrice) /
                            product.originalPrice) *
                          100
                        ).toFixed(0)}
                        %
                      </span>
                    </div>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full aspect-square object-cover border border-gray-200 rounded-xl"
                    />
                  </div>
                  <h3 className="mt-4 text-lg text-slate-900/80 font-semibold">
                    {product.name}
                  </h3>

                  <div className="flex items-center space-x-1 mt-2">
                    <p className="text-xl font-semibold text-green-600">
                      ${product.discountPrice.toFixed(2)}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <div
            className={`swiper-button-prev swiper-${id} absolute left-0 top-1/2 transform -translate-y-1/2 
                          z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleLeft} className="text-white" />
          </div>
          <div
            className={`swiper-button-next swiper-${id} absolute  right-0 top-1/2 transform -translate-y-1/2 
                          z-10 bg-green-700 rounded-full flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleRight} className="text-white" />
          </div>
        </div>
        <div
          className={`swiper-pagination swiper-${id} flex justify-center mt-6 mb-8`}
        ></div>

      </div>
    </div>
  );
};

export default ProductSlider3;
