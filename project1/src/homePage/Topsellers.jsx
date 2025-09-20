import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faStar } from "@fortawesome/free-solid-svg-icons";

const Topsellers = () => {
  const sellers = [
    {
      id: 1,
      name: "Book Haven",
      img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      banner:
        "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      reviewCount: 128,
      productCount: 42,
      rating: 4.7,
    },
    {
      id: 2,
      name: "Tech Gadgets",
      img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      banner:
        "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      reviewCount: 92,
      productCount: 36,
      rating: 4.8,
    },
    {
      id: 3,
      name: "Fashion Hub",
      img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      banner:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      reviewCount: 215,
      productCount: 58,
      rating: 4.5,
    },
    {
      id: 4,
      name: "Home Essentials",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      banner:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80",
      reviewCount: 167,
      productCount: 64,
      rating: 4.9,
    },
  ];

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div className="bg-white shadow-even-lg py-10 px-4 rounded-2xl">
        <div className="flex items-center justify-between px-4 mb-8">
          <h1 className="text-3xl font-bold text-green-600">Top Sellers</h1>
          <div
            className="text-green-600 flex justify-center items-center space-x-2 
                        hover:text-green-700 transition-colors cursor-pointer"
          >
            <span>View All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>

        {/* Seller cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6 px-4">
          {sellers.map((seller) => (
            <div
              key={seller.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg 
                         transition-shadow duration-300"
            >
              <div className="h-28 overflow-hidden">
                <img
                  src={seller.banner}
                  alt={`${seller.name} banner`}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 flex items-center">
                <div
                  className="rounded-full border-2 border-green-600 
                                overflow-hidden shadow-md w-18 h-18 flex-shrink-0"
                >
                  <img
                    src={seller.img}
                    alt={seller.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="ml-4">
                  <h3 className="font-semibold text-lg mb-1 text-slate-900/80">
                    {seller.name}
                  </h3>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-green-600">
                      {seller.rating}
                    </span>
                    <FontAwesomeIcon
                      size="xs"
                      icon={faStar}
                      className="text-orange-300"
                    />
                    <span className="text-sm text-slate-900/50">Rating</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-between gap-8 text-sm border border-gray-200 px-4 py-4 text-slate-900/80">
                <div className="bg-gray-200 p-2 w-full text-center rounded-lg font-medium">
                  <span className="text-green-600 font-bold">{seller.reviewCount}</span> Reviews
                </div>
                <div className="bg-gray-200 p-2 w-full text-center rounded-lg font-medium">
                  <span className="text-green-600 font-bold">{seller.productCount}</span> Products
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Topsellers;
