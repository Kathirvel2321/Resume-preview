import React from "react";
import { useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  let buttons;
  if (location.pathname == "/") {
    buttons = (
      <>
        <button className="btn md:text-base text-xs bg-white/5  font-bold duration-300 hover:bg-slate-300/20 rounded-sm md:rounded-xl p-1 md:py-2 md:px-3">
          Login
        </button>
        <button className="btn md:text-base text-xs bg-blue-800 font-bold duration-300 hover:bg-blue-600 rounded-sm md:rounded-xl     p-1 md:py-2 md:px-3 ">
          Create My Resume
        </button>
      </>
    );
  } else {
    buttons = (
      <>
        <div className="profile-image h-10 w-10 rounded-full overflow-hidden border ">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.BrIw2jsHGAiKMR-a9OUPbwHaE8?pid=Api&P=0&h=180"
            alt="profile"
            className="h-full w-full object-cover"
          />
        </div>
        <button className="btn md:text-base text-xs bg-blue-800 font-bold duration-300 hover:bg-blue-600 rounded-sm md:rounded-xl     p-1 md:py-2 md:px-3 ">
          Create My Resume
        </button>
      </>
    );
  }
  return (
    <>
      <nav>
        <div
          className="font-display  h-20 text-white flex justify-center items-center "
          style={{ backgroundColor: "#131022", border: "3px solid #201d2e" }}
        >
          <div className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 gap-5">
            <div className="logoHeading flex  items-center gap-2 ">
              <svg
                className="text-primary flex items-center "
                fill="none"
                height="24"
                viewBox="0 0 24 24"
                width="24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  className="stroke-blue-600"
                  d="M12 1.5L23.25 12L12 22.5L0.75 12L12 1.5Z"
                  stroke="currentColor"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                ></path>
                <path
                  className="fill-blue-600"
                  d="M17.25 10.5H6.75L12 4.5L17.25 10.5Z"
                  fill="currentColor"
                ></path>
              </svg>
              <h1 className="text-2xl font-display font-bold tracking-tighter cursor-pointer">
                ResumeCraft
              </h1>
            </div>

            <div className=" hidden md:flex gap-8 md:justify-start justify-center">
              <span className="hover:text-blue-600 md:text-sm  transition-all duration-300 cursor-pointer">
                Templates
              </span>
              <span className="hover:text-blue-600 md:text-sm  transition-all duration-300 cursor-pointer">
                Examples
              </span>
              <span className="hover:text-blue-600 md:text-sm  transition-all duration-300 cursor-pointer">
                Pricing
              </span>
            </div>

            <div className="buttons  flex md:gap-4 gap-2 ">{buttons}</div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
