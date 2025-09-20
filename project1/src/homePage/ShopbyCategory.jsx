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

const ShopbyCategory = ({ id }) => {
  const categories = [
    {
      id: 1,
      name: "Men's Fashion",
      description: "Shirts, pants, shoes & more",
      image:
        "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=500&auto=format&fit=crop",
      color: "#c0cdf6",
    },
    {
      id: 2,
      name: "Women's Fashion",
      description: "Dresses, tops, accessories",
      image:
        "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=500&auto=format&fit=crop",
      color: "#fbcbce",
    },
    {
      id: 3,
      name: "Kid's Fashion",
      description: "Trendy & comfy for kids",
      image:
        "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?q=80&w=500&auto=format&fit=crop",
      color: "#aff9c8",
    },
    {
      id: 4,
      name: "Health & Beauty",
      description: "Skincare, wellness, more",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60",
      color: "#f9f0aa",
    },
    {
      id: 5,
      name: "Health & Beauty",
      description: "Skincare, wellness, more",
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60",
      color: "#fae2bf",
    },
  ];

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div className="bg-white shadow-even-lg py-10 px-4 rounded-2xl">
        <div className="flex items-center justify-between px-4">
          <h1 className="text-3xl font-bold text-green-600">
            Shop by Category
          </h1>
          <div
            className="text-green-600 flex justify-center items-center space-x-2 
                        hover:text-green-700 transition-colors cursor-pointer"
          >
            <span>Browse All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>
        <div className="relative">
          <Swiper
            modules={[Navigation]}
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
                slidesPerView: 3,
              },
              1280: {
                slidesPerView: 3,
              },
              1536: {
                slidesPerView: 5,
              },
            }}
            className="swiper-container px-4"
          >
            {categories.map((category) => (
              <SwiperSlide
                key={category.id}
                className="flex justify-center py-10 px-4"
              >
                <div
                  className="relative bg-white p-4 rounded-[3rem] border-2 border-white 
                             shadow-even-lg w-full transition-transform duration-300 hover:scale-102 
                             flex items-center h-36 text-slate-900/80 gap-4 overflow-hidden"
                >
                  <div
                    className="absolute h-20 aspect-square -top-7 -left-7  rounded-[3rem] opacity-30"
                    style={{ backgroundColor: category.color }}
                  ></div>

                  <div
                    style={{ backgroundColor: category.color }}
                    className="p-2 rounded-2xl aspect-square relative z-10"
                  >
                    <div className="overflow-hidden shadow-md w-10 h-10 flex-shrink-0">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full aspect-square object-cover"
                      />
                    </div>
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                    <div className="flex justify-center items-center text-slate-900/70">
                      {category.description}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div
            className={`swiper-button-prev swiper-${id} absolute left-0 top-1/2 transform 
                        z-10 bg-green-700 rounded-full flex items-center 
                        justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleLeft} className="text-white" />
          </div>
          <div
            className={`swiper-button-next swiper-${id} absolute  right-0 top-1/2 
                        transform z-10 bg-green-700 rounded-full 
                        flex items-center justify-center p-3 h-10 w-10 shadow-md cursor-pointer`}
          >
            <FontAwesomeIcon icon={faAngleRight} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopbyCategory;
