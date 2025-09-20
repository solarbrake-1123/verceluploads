import React from "react";
import Navbar from "@/components/navbar/Navbar";
import FlashDeal from "./FlashDeal";
import ProductSlider3 from "./ProductSlider3";
import FeaturedDeal from "./FeaturedDeal";
import ShopbyCategory from "./ShopbyCategory";
import ProductSlider1 from "./ProductSlider1";
import Banner1 from "./Banner1";
import Topsellers from "./Topsellers";
import Dealoftheday from "./Dealoftheday";
import ProductSlider2 from "./ProductSlider2";
import BrandSlider from "./BrandSlider";
import Banner2 from "./Banner2";
import Features from "./Features";
import About from "./About";
import Footer from "./Footer";
const HomePage = () => {
  return (
    <>
      <Navbar />
      <FlashDeal
        id={"flashdeal"}
        sectionTitle={"Flash Deal"}
        description={"Hurry Up! The offer is limited. Grab while it lasts"}
      />
      <ProductSlider3
        id={"featuredproduct"}
        sectionTitle={"Featured Products"}
      />
      <ShopbyCategory id="shopbycategory" />
      <FeaturedDeal />
      <ProductSlider1
        id={1}
        sectionTitle={
          <div className="text-blue-100">
            <img src="/clearanceSale.jpg" alt="" />
          </div>
        }
      />
      <Banner1 />
      <Topsellers />
      <Dealoftheday />
      <ProductSlider2 id={"new-arrivals"} sectionTitle={"New Arrivals"} />
      <ProductSlider2
        id={"best-selling"}
        sectionTitle={"Best Sellings Product"}
      />
      <BrandSlider id={"bradns"} sectionTitle={"Brands"} />
      <Banner2 />
      <ProductSlider1 id={"womans-fashion"} sectionTitle={"Women's Fashion"} />
      <ProductSlider1
        id={"phones-and-gadgets"}
        sectionTitle={"Phones & Gadgets"}
      />
      <Features />
      <About />
      <Footer />
    </>
  );
};

export default HomePage;
