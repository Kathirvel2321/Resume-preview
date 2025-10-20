import React from "react";

const Finalpage = () => {
  return (
    <div>
      <div className="relative min-h-screen overflow-hidden bg-[#131022] bg-[radial-gradient(circle_at_30%_107%,_rgba(55,19,236,0.25)_0%,_rgba(55,19,236,0)_25%)] ">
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
        <div
          className=" relative border w-[90%]  md:w-1/2 m-auto space-y-4 flex flex-col flex-wrap items-center rounded-3xl shadow-lg font-display justify-center px-4 sm:px-8 p-2 mt-5 "
          style={{ backgroundColor: "#131022", border: "3px solid #201d2e" }}
        >
          <h1 className="md:text-4xl font-bold text-xl text-white">
            Download Successful!
          </h1>
          <p className="md:text-sm text-xs text-white/50  text-center md:px-28 ">
           Your resume has been downloaded. You can customize it again or download another version.
          </p>
          
          <div className="border-4 border-[#423a67] rounded-2xl bg-orange-200/90 relative w-[90%] m-auto md:h-[500px]">
            <img
              src="/image.png"
              alt="Resume Preview"
              className=" flex m-auto object-contain md:w-full max-w-sm relative h-full w-[80%]"
            />
            
              <h1 className=" absolute bottom-20 text-black/70 md:text-4xl text-xl font-bold px-5">
                Resume Preview
              </h1>
              <p className="absolute bottom-16 text-black/70 font-bold md:text-sm text-xs px-5">
                A quick look at your doucument
              </p>
            </div>
            <div className="flex justify-evenly w-full">
                <button className="btn md:text-base text-xs bg-blue-800 font-bold duration-300 hover:bg-blue-600   rounded-lg md:rounded-xl text-white   px-5 p-1 md:py-2 md:px-14 ">
          Customize Resume
        </button><button className="btn md:text-base text-xs bg-blue-800 font-bold duration-300 hover:bg-blue-600 rounded-lg md:rounded-xl text-white    px-5 p-1 md:py-2 md:px-14 ">
          Upload Another
        </button>
            </div>
          
        </div>
      </div>
    </div>
  );
};

export default Finalpage;
