import React from "react";
import {
  faBlog,
  faBuilding,
  faCircleQuestion,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const About = () => {
  return (
    <div className="container mx-auto px-6 font-poppins text-slate-900/80 my-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 border border-gray-200 rounded-2xl flex flex-col gap-2 items-center justify-center">
          <FontAwesomeIcon
            icon={faBuilding}
            size="2x"
            className="text-green-600"
          />
          <h3 className="font-bold text-xl mt-4">About Us</h3>
          <p className="text-slate-900/50">Know about our company more.</p>
        </div>
        <div className="p-6 border border-gray-200 rounded-2xl flex flex-col gap-2 items-center justify-center">
          <FontAwesomeIcon
            icon={faHeadset}
            size="2x"
            className="text-green-600"
          />
          <h3 className="font-bold text-xl mt-4">Contact Us</h3>
          <p className="text-slate-900/50">We are Here to Help.</p>
        </div>
        <div className="p-6 border border-gray-200 rounded-2xl flex flex-col gap-2 items-center justify-center">
          <FontAwesomeIcon
            icon={faCircleQuestion}
            size="2x"
            className="text-green-600"
          />
          <h3 className="font-bold text-xl mt-4">FAQ</h3>
          <p className="text-slate-900/50">Get all Answers.</p>
        </div>
        <div className="p-6 border border-gray-200 rounded-2xl flex flex-col gap-2 items-center justify-center">
          <FontAwesomeIcon icon={faBlog} size="2x" className="text-green-600" />
          <h3 className="font-bold text-xl mt-4">Blog</h3>
          <p className="text-slate-900/50">Check Latest Blogs.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
