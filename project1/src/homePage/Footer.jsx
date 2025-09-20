import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faMobileScreenButton,
  faUser,
  faBolt,
  faStar,
  faFire,
  faClock,
  faTruck,
  faThumbsUp,
  faCircleInfo,
  faFileContract,
  faUserSecret,
  faRotateLeft,
  faRightLeft,
  faBan,
  faTicketSimple,
  faLocationDot,
  faPaperPlane,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebook,
  faLinkedin,
  faGoogle,
  faPinterest,
  faInstagram,
  faApple,
  faGooglePlay,
  faLinkedinIn,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
  return (
    <footer className="bg-green-50 pt-14 pb-6 font-poppins">
      <div className="container mx-auto px-4">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 
                        bg-white px-6 py-20 rounded-2xl shadow-xl/5"
        >
          <div>
            <div className="space-x-2">
              <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
              <h1 className="text-2xl font-bold text-green-700">TechValley</h1>
            </div>
            <p className="mt-2 text-gray-500">
              Empowering your shopping journey with trust and innovation.
            </p>
            <div className="mt-4 space-y-5">
              <p className="font-semibold text-green-600 text-lg flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faMobileScreenButton}
                  className="text-green-600"
                />
                Download Our App
              </p>
              <div className="flex space-x-4 mt-2">
                <button
                  className="px-4 py-2 bg-green-50 text-green-800 rounded-full 
                                     shadow-md/5 flex items-center gap-2 font-medium cursor-pointer"
                >
                  <FontAwesomeIcon icon={faApple} />
                  App Store
                </button>
                <button
                  className="px-4 py-2 bg-green-50 text-green-800 rounded-full 
                                     shadow-md/5 flex items-center gap-2 font-medium cursor-pointer"
                >
                  <FontAwesomeIcon icon={faGooglePlay} />
                  Google Play
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-xl font-bold text-green-700">Quick Links</h3>
              <ul className="mt-4 space-y-2 text-slate-900/85">
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faUser} />
                  <span>Profile Info</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faBolt} />
                  <span>Flash Deal</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faStar} />
                  <span>Featured Products</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faFire} />
                  <span>Best Selling Product</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faClock} />
                  <span>Latest Products</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faThumbsUp} />
                  <span>Top Rated Product</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faTruck} />
                  <span>Track Order</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold text-green-700">Other</h3>
              <ul className="mt-4 space-y-2 text-slate-900/80">
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faCircleInfo} />
                  <span>About Us</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faFileContract} />
                  <span>Terms & Condition</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faUserSecret} />
                  <span>Privacy Policy</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faRotateLeft} />
                  <span>Privacy Policy</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faRightLeft} />
                  <span>Return Policy</span>
                </li>
                <li className="flex items-center space-x-2 cursor-pointer">
                  <FontAwesomeIcon icon={faBan} />
                  <span>Cancellation</span>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-green-700">Contact</h3>
            <ul className="mt-4 space-y-2 text-slate-900/85">
              <li className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faPhone} />
                <span>+00xxxxxxxxxx</span>
              </li>
              <li className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faEnvelope} />
                <span>c********@6amtech.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <FontAwesomeIcon icon={faTicketSimple} />
                <span>Support Ticket</span>
              </li>
            </ul>

            <h3 className="text-xl font-bold text-green-700 mt-4">Address</h3>
            <p className="flex items-center text-slate-900/60 text-sm mt-2">
              <FontAwesomeIcon icon={faLocationDot} />
              Kingston, New York 12401 United States
            </p>

            <h3 className="text-xl font-bold text-green-700 mt-4">
              Newsletter
            </h3>
            <form className="mt-2">
              <label htmlFor="email" className="text-slate-900/60 text-sm">
                Subscribe to our new channel to get latest updates
              </label>
              <div className="flex items-center mt-2">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="w-full px-4 py-2 h-10 rounded-l-xl border text-sm border-gray-300"
                />
                <button
                  type="submit"
                  className="bg-green-700 hover:bg-green-800 text-sm text-white 
                               flex items-center gap-2 p-2 border border-green-700 
                               hover:border-green-800 rounded-r-xl h-10 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="bg-white py-2 px-4 mt-6 mx-4 rounded-full shadow-xl/5 flex flex-col sm:flex-row justify-between items-center">
          <div className="flex justify-center space-x-2">
            <div className="p-2 bg-green-100 w-10 h-10 flex justify-center items-center 
                            cursor-pointer hover:bg-green-200 rounded-full">
              <FontAwesomeIcon icon={faLinkedinIn} className="text-green-700 w-6" />
            </div>
            <div className="p-2 bg-green-100 w-10 h-10 flex justify-center items-center 
                            cursor-pointer hover:bg-green-200 rounded-full">
              <FontAwesomeIcon icon={faGoogle} className="text-green-700 w-6" />
            </div>
            <div className="p-2 bg-green-100 w-10 h-10 flex justify-center items-center 
                            cursor-pointer hover:bg-green-200 rounded-full">
              <FontAwesomeIcon icon={faPinterest} className="text-green-700 w-6" />
            </div>
            <div className="p-2 bg-green-100 w-10 h-10 flex justify-center items-center 
                            cursor-pointer hover:bg-green-200 rounded-full">
              <FontAwesomeIcon icon={faInstagram} className="text-green-700 w-6" />
            </div>
            <div className="p-2 bg-green-100 w-10 h-10 flex justify-center items-center 
                            cursor-pointer hover:bg-green-200 rounded-full">
              <FontAwesomeIcon icon={faFacebookF} className="text-green-700 w-6" />
            </div>
          </div>
          <div className=" text-slate-900/60">
            <p>© 2025 TechValley. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
