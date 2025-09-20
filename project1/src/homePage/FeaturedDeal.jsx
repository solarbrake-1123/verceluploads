import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

const FeaturedDeal = () => {
  const products = [
    {
      id: 1,
      name: "Smart LED Tv",
      image:
        "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      feature: ["Crystal clear display", "4K UHD"],
      price: 499,
      discountPrice: 479,
      discountType: "dollar",
      discountValue: 20,
      discountColor: "green",
      newDeal: true,
    },
    {
      id: 2,
      name: "Wireless Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      feature: ["Noise cancellation", "30hrs battery"],
      price: 199,
      discountPrice: 149,
      discountType: "percent",
      discountValue: 25,
      discountColor: "yellow",
      newDeal: false,
    },
    {
      id: 3,
      name: "Smartphone Pro",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=880&q=80",
      feature: ["128GB Storage", "Triple camera"],
      price: 899,
      discountPrice: 799,
      discountType: "dollar",
      discountValue: 100,
      discountColor: "red",
      newDeal: false,
    },
    {
      id: 4,
      name: "Coffee Maker",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      feature: ["Programmable", "Thermal carafe"],
      price: 89,
      discountPrice: 69,
      discountType: "dollar",
      discountValue: 22,
      discountColor: "green",
      newDeal: false,
    },
  ];

  const DiscountBadge = ({ product }) => {
    if (product.newDeal) {
      return (
        <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-md font-semibold text-sm">
          New Deal
        </div>
      );
    }

    if (product.discountType === "dollar") {
      const bgColor =
        product.discountColor === "green" ? "bg-green-600" : "bg-red-600";
      return (
        <div
          className={`absolute top-4 left-4 ${bgColor} text-white px-3 py-1 rounded-md font-semibold text-sm`}
        >
          Save ${product.discountValue}
        </div>
      );
    }

    if (product.discountType === "percent") {
      return (
        <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-md font-semibold text-sm">
          {product.discountValue}% Off
        </div>
      );
    }

    return null;
  };

  return (
    <div className="container mx-auto my-12 px-4 relative font-poppins">
      <div>
        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
          <div className="space-y-2 mb-4 md:mb-0">
            <h1 className="text-3xl font-bold text-green-600">Featured Deal</h1>
            <p className="text-slate-900/50 text-lg">
              Discover top deals handpicked for you!
            </p>
          </div>

          <div className="text-green-600 flex justify-center items-center space-x-2 hover:text-green-700 transition-colors cursor-pointer">
            <span>View All</span>
            <FontAwesomeIcon icon={faArrowRight} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <DiscountBadge product={product} />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold text-slate-900/80 mb-2">
                  {product.name}
                </h3>

                <div className="mb-3 flex flex-wrap gap-1">
                  {product.feature.map((feat, index) => (
                    <span key={index} className="text-sm text-slate-900/50">
                      {feat}
                      {index !== product.feature.length - 1 && ","}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-slate-900/50 line-through">
                      ${product.price}
                    </span>
                    <span className="text-xl font-bold text-green-600">
                      ${product.discountPrice}
                    </span>
                  </div>

                </div>
                <button className="bg-green-600 hover:bg-green-700 text-white w-full
                                    px-4 py-2 rounded-lg flex items-center justify-center
                                    space-x-1 transition-colors mt-2">
                  <span className="text-md text-center font-semibold">Shop Now</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedDeal;
