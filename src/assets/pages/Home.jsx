import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import Customization from "./Customization";

const Home = () => {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-[#131022] bg-[radial-gradient(circle_at_30%_107%,_rgba(55,19,236,0.25)_0%,_rgba(55,19,236,0)_25%)]">
        <div
          className="absolute inset-0 z-0"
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

        <div
          className="hero border w-[90%] h-96 md:w-1/2 m-auto space-y-4 flex flex-col flex-wrap items-center my-20 rounded-3xl shadow-lg font-display justify-center px-4 sm:px-8 "
          style={{ backgroundColor: "#131022", border: "3px solid #201d2e" }}>
          <h1 className="text-white md:text-6xl text-3xl font-bold text-center md:px-10 ">
            Design Your Resume Your Way
          </h1>
          <p className="text-gray-400 md:text-xl text-sm">
            Upload your resume and customize instantly
          </p>
          <Link to="/customization">
            <button className="bg-blue-800 md:py-2 md:px-5 p-1 rounded-lg md:rounded-xl shadow-md shadow-blue-800 hover:bg-blue-600 transition-all duration-300 text-white font-bold">
            Let's go
          </button>
        </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
