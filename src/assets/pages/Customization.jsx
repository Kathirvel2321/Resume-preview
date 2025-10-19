import React from "react";
import Navbar from "../components/Navbar";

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
      <div className="md:grid md:grid-cols-3  min-h-screen p-5  font-display flex flex-col ">
        <div className="col-span-2 h-28 py-5">
          <h1 className="font-bold text-5xl text-white px-10 ">
            Resume Preview{" "}
          </h1>
          <p className=" text-lg text-white/50 px-10 ">
            Review and customize your resume before download
          </p>
        </div>

        <div className="h-50 relative   ">
          <div className="customize  w-[90%] m-auto rounded-2xl bg-white/10 flex flex-col p-5 space-x-1 justify-center">
            <h1 className="text-2xl font-bold text-white ">Customization</h1>
            <p className="text-white mt-5 text-lg">colour palette</p>
            <div className=" flex gap-1 mt-2">
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full bg-red-600 flex"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full bg-violet-600 flex"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full bg-yellow-600 flex"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full bg-blue-600 flex"></span>
                <span className="h-7 w-7 border-4 border-double border-blue-800/70 rounded-full bg-green-600 flex"></span></div>
            <p className="text-white text-lg mt-5">Font</p>
            <select name="Font" id="1" className="p-2 bg-transparent border border-gray-400 rounded-xl text-white/50 mt-2  ">
              <option value="1">Space Grotesk</option>
            </select>
            <div className="justify-between flex">
                <p className="text-white mt-5 inline-block">Theme</p>
                <button className=" mt-5 w-14 h-7 bg-gray-400 rounded-full p-1 inline-block">
              <div className="bg-white w-5 h-5 rounded-full shadow-md"></div>
            </button></div>
          </div>
        </div>

        <div className="border-4 border-[#423a67] rounded-2xl md:row-span-3 md:col-span-2 -mt-60 m-10 bg-orange-200/90 relative ">
          {/* Image container */}
          <div className="relative h-full w-full myScroll overflow-y-scroll ">
            {/* Uploaded image */}
            <img
              src="/image.png"
              alt="Resume Preview"
              className="absolute flex left-36 h-100 object-contain / "
            />
          </div>
        </div>

        <div className="h-50 relative -mt-7">
          <div className="customize  w-[90%] m-auto rounded-2xl bg-white/10 flex flex-col p-5 space-x-1 gap-3">
          <h1 className="text-2xl font-bold text-white ">Sections</h1>
          <div className=" flex gap-3 mt-3">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Name</span>
          </div>
          <div className=" flex gap-3">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Skills</span>
          </div>
          <div className=" flex gap-3">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Education</span>
          </div>
          <div className=" flex gap-3">
          <img src="https://www.svgrepo.com/show/496669/tick-circle.svg" alt="tick" className="h-5 w-5 bg-blue-500 rounded-full object-cover " /><span className="text-white/85 text-sm">Projects</span>
          </div>
          </div>
        </div>

        <div className="flex justify-center items-start -mt-4">
            <button className="btn md:text-base text-xs bg-blue-800 font-bold duration-300 hover:bg-blue-600 rounded-sm md:rounded-xl     p-2 md:py-2 md:px-40   ">
                <img src="	https://hugeicons.com/_next/image?url=https%3A%2F%…e-02-stroke-rounded%403x.webp%3Fv%3D3.0&w=64&q=75" className="w-5 inline" alt="" /><span className="text-white">Download</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default Customization;
