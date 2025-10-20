import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
const Customization = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-r from-[#131022] to-[#21173b]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, #3713ec 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          opacity: 0.1,
          pointerEvents: "none",
        }}
      />
      <div className="relative z-10">
        <Navbar />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 md:min-h-screen p-5  font-display md:gap-10 gap-2  ">
        
        <div className=" order-1 md:col-span-2 h-28 md:py-5">
          <h1 className="font-bold md:text-5xl text-3xl text-white text-center md:px-10 md:text-left ">
            Resume Preview
          </h1>
          <p className=" md:text-lg text-xs text-white/50 px-10 text-center md:text-left ">
            Review and customize your resume before download
          </p>
        </div>

        <div className=" order-3 md:order-2 h-50 relative">
          <div className="customize  w-[90%] m-auto rounded-2xl bg-white/10 flex flex-col p-5 space-x-1 justify-center">
            <h1 className="text-2xl font-bold text-white ">Customization</h1>
            <p className="text-white mt-5 text-lg">colour palette</p>
            <div className=" flex gap-1 mt-2 ">
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full  bg-red-600 flex hover:scale-125 transition-all duration-700"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full  bg-violet-600 flex hover:scale-125 transition-all duration-700"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full  bg-yellow-600 flex hover:scale-125 transition-all duration-700"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full  bg-blue-600 flex hover:scale-125 transition-all duration-700"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full  bg-green-600 flex hover:scale-125 transition-all duration-700"></span></div>
            <p className="text-white text-lg mt-5">Font</p>
            <select name="Font" id="1" className="p-2 bg-transparent border border-gray-400 rounded-xl text-white/50 mt-2  ">
              <option className="list" value="1">Space Grotesk</option>
              <option className="list" value="2">Arial</option>
              <option className="list" value="3">Helvetica</option>
              <option className="list" value="4">Verdana</option>
              <option className="list" value="5">Calibri</option>
              <option className="list" value="6">Noto</option>
              <option className="list" value="7">Lucida Sans</option>
              <option className="list" value="8">Gill Sans</option>
              <option className="list" value="9">Avanta Garde</option>
            </select>
            <div className="justify-between flex">
                <p className="text-white mt-5 inline-block">Theme</p>
                <button className=" mt-5 w-14 h-7 bg-gray-400 rounded-full p-1 inline-block">
              <div className="bg-white w-5 h-5 rounded-full shadow-md"></div>
            </button></div>
          </div>
        </div>

        <div className="order-2 md:order-3 border-4 border-[#423a67] rounded-2xl md:row-span-3 md:col-span-2 md:-mt-56 -mt-10  bg-orange-200/90 relative w-[90%] m-auto">
          {/* Image container */}
          <div className="relative h-full w-full myScroll overflow-auto  ">
            {/* Uploaded image */}
            <img
              src="/image.png"
              alt="Resume Preview"
              className=" flex m-auto object-contain md:w-full max-w-sm relative h-full w-[80%]"
            />
          </div>
        </div>

        <div className=" order-4 h-50 relative md:-mt-7">
          <div className="customize  w-[90%] m-auto rounded-2xl bg-white/10 flex flex-col p-5 space-x-1 gap-3">
          <h1 className="text-2xl font-bold text-white ">Sections</h1>
          <div className=" flex gap-3 hover:bg-gray-400/20 p-1 rounded mt-3">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Name</span>
          </div>
          <div className=" flex gap-3 hover:bg-gray-400/20 p-1 rounded">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Skills</span>
          </div>
          <div className=" flex gap-3 hover:bg-gray-400/20 p-1 rounded">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Education</span>
          </div>
          <div className=" flex gap-3 hover:bg-gray-400/20 p-1 rounded">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Projects</span>
          </div>
          </div>
        </div>

        <div className=" order-5 flex justify-center items-start md:-mt-7">
            <Link to="/upload">
            <button className="btn md:text-base text-sm bg-blue-800 font-bold duration-300 hover:bg-blue-600 hover:scale-105 rounded-sm md:rounded-xl px=10 p-2 py-2 md:px-40    ">
                <img src="	https://hugeicons.com/_next/image?url=https%3A%2F%…e-02-stroke-rounded%403x.webp%3Fv%3D3.0&w=64&q=75" className="w-5 inline" alt="" /><span className="text-white">Download</span>
            </button>
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Customization;
