import React from "react";
import Timer from "@/components/common/Timer";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

const Dealoftheday = () => {
  const product = {
    id: 1,
    name: "Notebook Laptops",
    image:
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
    originalPrice: 419.0,
    discountPrice: 377.1,
    rating: 5,
  };

  // Calculate discount percentage
  const discountPercent = Math.round(
    ((product.originalPrice - product.discountPrice) / product.originalPrice) *
      100
  );

  return (
    <div className="container mx-auto px-4 text-slate-900/80 font-poppins flex flex-col lg:flex-row gap-10 py-8">
      <div className="flex flex-col gap-10">
        <div
          className="bg-gray-200 text-slate-900/80 border border-green-600 
                        shadow-lg w-full lg:w-96 rounded-xl p-8 flex flex-col items-center"
        >
          <h1 className="text-xl font-bold text-green-600 uppercase text-center mb-6">
            Deal of the Day
          </h1>

          {/* Product Image with Discount Badge */}
          <div className="relative w-64 h-64 aspect-square mb-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl shadow-even-lg"
            />
            <div className="absolute top-2 left-2 bg-green-600 text-white font-bold py-1 px-3 rounded-md text-sm">
              -{discountPercent}%
            </div>
          </div>

          <div className="text-center w-full">
            <h2 className="text-xl font-bold mb-2">{product.name}</h2>
            <div className="flex justify-center items-center space-x-4">
              <p className="text-sm text-slate-900/50 line-through">
                ${product.originalPrice.toFixed(2)}
              </p>
              <p className="text-xl font-bold text-green-600">
                ${product.discountPrice.toFixed(2)}
              </p>
            </div>
          </div>
          <div className="mt-4">
            <button
              className="uppercase px-4 py-2 bg-green-600 font-semibold text-white 
                               rounded-lg cursor-pointer hover:bg-green-700 transition-colors"
            >
              Buy now
            </button>
          </div>
        </div>

        {/* Timer Component */}
        <div className="w-full lg:w-auto">
          <Timer
            targetDate="2026-01-01T00:00:00"
            className="bg-white text-white shadow-lg w-full lg:w-96"
          />
        </div>
      </div>

      <LatestProducts />
    </div>
  );
};

const LatestProducts = () => {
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
      name: "Smartphone",
      image:
        "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80",
      originalPrice: 799.0,
      discountPrice: 699.99,
    },
    {
      id: 7,
      name: "Tablet",
      image:
        "https://images.unsplash.com/photo-1561154464-82e9adf32764?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80",
      originalPrice: 349.0,
      discountPrice: 299.99,
    },
    {
      id: 8,
      name: "Wireless Earbuds",
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=872&q=80",
      originalPrice: 129.0,
      discountPrice: 99.99,
    },
  ];

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-green-600">
          Latest Products
        </h1>
        <button className="flex items-center text-md gap-2 cursor-pointer text-green-600 hover:text-green-700 transition-colors">
          <span>View all</span>
          <FontAwesomeIcon icon={faArrowRight} />
        </button>
      </div>

      {/* Product Grid - Limited to 2 rows (8 products max) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {products.slice(0, 8).map((product) => {
          const discountPercent = Math.round(
            ((product.originalPrice - product.discountPrice) /
              product.originalPrice) *
              100
          );

          return (
            <ProductCard
              key={product.id}
              product={product}
              discountPercent={discountPercent}
            />
          );
        })}
      </div>
    </div>
  );
};

const ProductCard = ({ product, discountPercent }) => {
  return (
    <div className="bg-white p-3 rounded-xl shadow-md border border-gray-200 transition-transform hover:scale-102 duration-300">
      <div className="relative aspect-square mb-2 mt-2 shadow-even-md rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover rounded-lg"
        />
        <div className="absolute top-1 left-1 bg-green-600 text-white font-bold py-1 px-2 rounded text-xs">
          -{discountPercent}%
        </div>
      </div>

      <div className="flex flex-col sm:mt-4 md:mt-6 lg:mt-8 items-center">
        <h3 className="text-sm md:text-md lg:text-lg font-semibold mb-1 line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-gray-400 text-xs md:text-sm line-through">
            ${product.originalPrice.toFixed(2)}
          </p>
          <p className="text-green-600 font-bold text-sm md:text-md lg:text-lg">
            ${product.discountPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dealoftheday;
