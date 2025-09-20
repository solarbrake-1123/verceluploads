import { useState, useRef, useEffect } from "react";
import { Search, Heart, User, ShoppingCart, Menu, X } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import ClickOutsideWrapper from "@/lib/ClickOutsideWrapper";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  faAngleDown,
  faAngleRight,
  faAngleUp,
  faTableCellsLarge,
} from "@fortawesome/free-solid-svg-icons";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

const Searchbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuTrigger = useRef(null);

  // Banner slides data (now used as full-background images)
  const bannerSlides = [
    {
      id: 1,
      title: "Summer Sale",
      subtitle: "Up to 50% Off",
      description: "On all electronics and home appliances",
      image:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
      cta: "Shop Now",
    },
    {
      id: 2,
      title: "New Arrivals",
      subtitle: "Latest Fashion Collection",
      description: "Discover the newest trends in clothing",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
      cta: "Explore",
    },
    {
      id: 3,
      title: "Free Shipping",
      subtitle: "On Orders Over $50",
      description: "Limited time offer - shop now and save",
      image:
        "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1600&q=80",
      cta: "Learn More",
    },
  ];

  return (
    <div className="font-poppins">
      {/* Top bar */}
      <div className="border-y">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-green-600">Dot Valley</div>
          </div>

          {/* Search Bar - Desktop/Tablet only */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full py-2 px-4 pr-10 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Search
                className="absolute right-3 top-2.5 h-5 w-5 text-gray-400"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button
              aria-label="Wishlist"
              className="p-4 cursor-pointer bg-green-100 rounded-full hover:bg-gray-100"
            >
              <Heart className="h-5 w-5" />
            </button>
            <button
              aria-label="Account"
              className="p-4 cursor-pointer bg-green-100 rounded-full hover:bg-gray-100"
            >
              <User className="h-5 w-5" />
            </button>
            <button
              aria-label="Open cart"
              className="p-4 cursor-pointer bg-green-100 rounded-full hover:bg-gray-100 relative"
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>
            <div className="flex flex-col justify-center items-center">
              <div className="text-sm">My cart</div>
              <div className="font-semibold">
                <span>$</span>0.00
              </div>
            </div>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md hover:bg-gray-100"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            ref={mobileMenuTrigger}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>
      <div className="block md:hidden border-b ">
        <div className="relative container mx-auto px-4 py-2">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full py-2 px-4 pr-10 rounded-lg border border-gray-300 bg-white/80 
                       backdrop-blur focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <Search
            className="absolute right-8 top-4.5 h-5 w-5 text-gray-500"
            aria-hidden="true"
          />
        </div>
      </div>

      {isMenuOpen && (
        <ClickOutsideWrapper
          onClose={() => {
            setIsMenuOpen(false);
          }}
          isOpen={isMenuOpen}
          triggerRef={mobileMenuTrigger}
        >
          <MobileMenu />
        </ClickOutsideWrapper>
      )}
      {/* Second Navbar Section */}
      <div>
        <div className="container mx-auto px-4 flex flex-col lg:flex-row mt-4 gap-4 lg:gap-8">
          <CategoryPrimary />

          <div className="flex-grow overflow-hidden relative">
            <NavbarTop />
            <div className="relative rounded-2xl overflow-hidden">
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                slidesPerView={1}
                pagination={{ clickable: true, el: ".banner-pagination" }}
                autoplay={{ delay: 5000 }}
                loop={true}
                className="h-full"
              >
                {bannerSlides.map((slide) => (
                  <SwiperSlide key={slide.id} className="h-full">
                    <div
                      className="relative w-full min-h-[220px] md:min-h-[320px] lg:min-h-[420px] flex items-end p-4 md:p-10"
                      style={{
                        backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.45), rgba(0,0,0,0.10)), url(${slide.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                      aria-label={slide.title}
                    >
                      {/* Responsive banner text box */}
                      <div className="p-4 md:p-10 bg-white/80 rounded-xl shadow-even-md max-w-md w-full">
                        <h2 className="text-xl md:text-3xl lg:text-4xl font-bold mb-2 text-green-600">
                          {slide.title}
                        </h2>

                        <p className="text-xs md:text-base text-slate-900/70 mb-5">
                          {slide.description}
                        </p>
                        <button className="bg-green-600 text-white px-3 md:px-6 py-2 text-sm md:text-base rounded-lg hover:bg-green-700 transition-colors">
                          {slide.cta}
                        </button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="banner-pagination absolute bottom-3 left-0 right-0 flex justify-center z-30 space-x-2"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CategoryPrimary = () => {
  return (
    <div className="hidden lg:block w-full lg:max-w-80 bg-white shadow-even-md rounded-xl overflow-hidden flex-shrink-0 h-fit">
      <div className="flex items-center justify-between w-full bg-green-600 px-4">
        <FontAwesomeIcon
          size="lg"
          icon={faTableCellsLarge}
          className="text-white"
        />
        <span className="font-medium text-white py-3 text-lg">Categories</span>
        <FontAwesomeIcon size="lg" icon={faAngleDown} className="text-white" />
      </div>
      <ul className="pb-4">
        <li className="border-b">
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=500&auto=format&fit=crop"
            }
            name={"Men's Fashion"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
        <li className="border-b">
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=500&auto=format&fit=crop"
            }
            name={"Women's Fashion"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
        <li className="border-b">
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?q=80&w=500&auto=format&fit=crop"
            }
            name={"Kid's Fashion"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
        <li className="border-b">
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60"
            }
            name={"Health & Beauty"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
        <li className="border-b">
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?q=80&w=500&auto=format&fit=crop"
            }
            name={"Men's Fashion"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
        <li>
          <CategoryExpand
            image={
              "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&auto=format&fit=crop&q=60"
            }
            name={"Health & Beauty"}
            subItems={["Shirts & Tops","Pants & Jeans","Shoes", "Accessories"] }
          />
        </li>
      </ul>
    </div>
  );
};

const CategoryExpand = ({ image, name, subItems = [] }) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center justify-between px-4 py-3 font-inter text-slate-900/80 cursor-pointer hover:bg-gray-100">
          <div className="flex items-center gap-3">
            <div className="overflow-hidden w-8 h-8 flex-shrink-0 rounded-md">
              <img
                src={image}
                alt={name}
                className="w-full aspect-square object-cover"
              />
            </div>
            <span>{name}</span>
          </div>
          <FontAwesomeIcon icon={faAngleRight} className="text-slate-900/50" />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent sideOffset={10} side="right" align="start" className="w-56 ml-1 bg-white shadow-lg rounded-md border font-poppins">
        {subItems.map((item, idx) => (
          <DropdownMenuItem key={idx} className="hover:bg-gray-100">
            {item}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const NavbarTop = () => {
  return (
    <nav className="hidden lg:flex gap-6 bg-green-600 px-6 xl:px-10 py-3 xl:gap-10 rounded-xl mb-4">
      <div className="text-white hover:text-gray-200 font-medium text-sm cursor-pointer">
        Home
      </div>
      <div className="text-white hover:text-gray-200 font-medium text-sm cursor-pointer">
        Brand
      </div>

      {/* Offers Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-white hover:text-gray-200 font-medium text-sm cursor-pointer focus:outline-none">
          Offers
          <FontAwesomeIcon icon={faAngleDown} className="ml-1" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48 bg-white rounded-md shadow-lg py-1 z-10 font-poppins">
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Special Offers
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Seasonal Discounts
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Bundle Deals
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Clearance Sale
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <div className="text-white hover:text-gray-200 font-medium text-sm cursor-pointer">
        Publication House
      </div>
      <div className="text-white hover:text-gray-200 font-medium text-sm cursor-pointer">
        All Vendors
      </div>

      {/* Vendor Zone Dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger className="flex items-center text-white hover:text-gray-200 font-medium text-sm cursor-pointer focus:outline-none">
          Vendor Zone
          <FontAwesomeIcon icon={faAngleDown} className="ml-1" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-50 bg-white rounded-md shadow-lg py-1 z-10 font-poppins">
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Vendor Dashboard
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Product Management
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Order Tracking
          </DropdownMenuItem>
          <DropdownMenuItem className="px-4 py-2 text-sm text-gray-700 hover:bg-green-100 cursor-pointer">
            Performance Analytics
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
};

const MobileMenu = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [expandedNav, setExpandedNav] = useState(null);

  return (
    <div className="lg:hidden absolute w-full bg-white border-b border-gray-200 py-4 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-6">
          {/* Categories */}
          <div className="space-y-2">
            <h3 className="font-medium text-gray-900 mb-3 text-lg">
              Categories
            </h3>

            {/* Men's Fashion */}
            <div>
              <div
                className="flex justify-between items-center text-gray-700 hover:text-green-600 transition-colors cursor-pointer "
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === "mens" ? null : "mens"
                  )
                }
              >
                Men's Fashion
                <FontAwesomeIcon
                  icon={expandedCategory === "mens" ? faAngleUp : faAngleDown}
                />
              </div>
              {expandedCategory === "mens" && (
                <div className="pl-4 mt-2 space-y-1">
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 1
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 2
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 3
                  </div>
                </div>
              )}
            </div>

            {/* Women's Fashion */}
            <div>
              <div
                className="flex justify-between items-center text-gray-700 hover:text-green-600 transition-colors cursor-pointer"
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === "womens" ? null : "womens"
                  )
                }
              >
                Women's Fashion
                <FontAwesomeIcon
                  icon={expandedCategory === "womens" ? faAngleUp : faAngleDown}
                />
              </div>
              {expandedCategory === "womens" && (
                <div className="pl-4 mt-2 space-y-1">
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 1
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 2
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 3
                  </div>
                </div>
              )}
            </div>

            {/* Kid's Fashion */}
            <div>
              <div
                className="flex justify-between items-center text-gray-700 hover:text-green-600 transition-colors cursor-pointer"
                onClick={() =>
                  setExpandedCategory(
                    expandedCategory === "kids" ? null : "kids"
                  )
                }
              >
                Kid's Fashion
                <FontAwesomeIcon
                  icon={expandedCategory === "kids" ? faAngleUp : faAngleDown}
                />
              </div>
              {expandedCategory === "kids" && (
                <div className="pl-4 mt-2 space-y-1">
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 1
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 2
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 3
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2">
            <h3 className="font-medium text-gray-900 mb-3 text-lg">
              Navigation
            </h3>

            {/* Home */}
            <div className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </div>

            {/* Brand */}
            <div className="text-gray-700 hover:text-green-600 transition-colors">
              Brand
            </div>

            {/* Offers */}
            <div>
              <div
                className="flex justify-between items-center text-gray-700 hover:text-green-600 transition-colors cursor-pointer"
                onClick={() =>
                  setExpandedNav(expandedNav === "offers" ? null : "offers")
                }
              >
                Offers
                <FontAwesomeIcon
                  icon={expandedNav === "offers" ? faAngleUp : faAngleDown}
                />
              </div>
              {expandedNav === "offers" && (
                <div className="pl-4 mt-2 space-y-1">
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 1
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 2
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 3
                  </div>
                </div>
              )}
            </div>

            {/* Publication House */}
            <div className="text-gray-700 hover:text-green-600 transition-colors">
              Publication House
            </div>

            {/* All Vendors */}
            <div>
              <div
                className="flex justify-between items-center text-gray-700 hover:text-green-600 transition-colors cursor-pointer"
                onClick={() =>
                  setExpandedNav(expandedNav === "vendors" ? null : "vendors")
                }
              >
                All Vendors
                <FontAwesomeIcon
                  icon={expandedNav === "vendors" ? faAngleUp : faAngleDown}
                />
              </div>
              {expandedNav === "vendors" && (
                <div className="pl-4 mt-2 space-y-1">
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 1
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 2
                  </div>
                  <div className="text-gray-600 text-sm hover:text-green-500 cursor-pointer">
                    Dummy Link 3
                  </div>
                </div>
              )}
            </div>

            {/* Vendor Zone */}
            <div className="text-gray-700 hover:text-green-600 transition-colors">
              Vendor Zone
            </div>
          </div>
        </div>

        {/* Mobile action buttons */}
        <div className="mt-6 pt-6 border-t border-gray-200 flex justify-around">
          <button className="flex flex-col items-center text-gray-700">
            <Heart className="h-6 w-6 mb-1" />
            <span className="text-sm">Wishlist</span>
          </button>
          <button className="flex flex-col items-center text-gray-700">
            <User className="h-6 w-6 mb-1" />
            <span className="text-sm">Account</span>
          </button>
          <button className="flex flex-col items-center text-gray-700 relative">
            <ShoppingCart className="h-6 w-6 mb-1" />
            <span className="text-sm">Cart</span>
            <span className="absolute -top-1 -right-4 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
export default Searchbar;
