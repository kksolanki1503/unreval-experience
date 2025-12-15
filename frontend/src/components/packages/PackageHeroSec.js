"use client";
import React, { useEffect, useLayoutEffect, useState } from "react";
// import styles from "./hero.module.css";

const PackageHeroSec = () => {
  return (
    <div
      className={`relative h-[125vw] sm:h-[56.25vw] flex justify-center w-full transition-all duration-300 !max-w-[1600px]  
        `}
      style={{ maxHeight: "calc(100vh - 4.5vw)" }}
    >
      {/* <div
        className="fixed min-w-[100vw] min-h-[98vh] mx-auto top-0 rounded-2xl object-cover -z-10"
      > */}
      <video
        src="/static/img/video.mp4"
        className={` absolute inset-0 h-full w-full max-w-[1600px] mx-auto  transition-all duration-300  rounded-2xl object-cover  -z-10`}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
      ></video>
      <div className="absolute inset-0 bg-gradient-to-t from-transparent to-black rounded-2xl -z-5"></div>
      {/* </div> */}

      <div
        className={`relative flex justify-center transition-all duration-300 items-center w-full  z-[999]`}
        style={{
          paddingBottom: "max(2.5vw , 1.2rem)",
          paddingLeft: "max(2.5vw, 0.8rem)",
        }}
      >
        <div
          className={`-z-10 flex flex-col  rounded-2xl duration-300  text-center `}
        >
          <div className="flex flex-col " style={{ gap: "min(2vw,.5rem)" }}>
            <div
              className="font-normal text-white md:mb-5 font-gersy"
              style={{
                fontSize: "clamp(1.6rem, 3vw, 2.8rem)",
                marginBottom: "max(.75rem , .75vw)",
                lineHeight: "clamp(2rem, 3.5vw, 3rem)",
              }}
            >
              Travel Like a Celebrity, Not a Tourist
            </div>

            <div
              className="not-italic font-normal text-white max-w-[600px] mx-auto font-dmSans"
              style={{
                fontSize: "clamp(0.7rem, 1.5vw, 0.9rem)",
                // marginBottom: "max(.75rem , .75vw)",
                lineHeight: "clamp(1rem, 1.8vw, 1.4rem)",
              }}
            >
              <p>
                Discover experiences tailored to every kind of traveler. From
                exclusive adventures and spontaneous getaways to luxurious
                escapes and rejuvenating retreats, our curated packages are
                designed to make every journey unforgettable.{" "}
              </p>
            </div>

            <div
              className="text-black bg-white rounded-full w-fit px-[16px] py-[10px] mx-auto cursor-pointer"
              style={{
                fontSize: "clamp(0.4rem, 3vw, 0.8rem)",
                // marginBottom: "max(.75rem , .75vw)",
                lineHeight: "clamp(1rem, 3vw, 1.4rem)",
              }}
            >
              See what’s waiting for you
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageHeroSec;
