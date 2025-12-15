"use client";
import React from "react";
import Link from "next/link";

const HeroSec = () => {
  return (
    <div
      className={`relative h-[125vw] sm:h-[56.25vw] flex justify-center w-full transition-all duration-300 !max-w-[1600px] 
        
        `}
      style={{ maxHeight: "calc(100vh - 4.5vw)" }}
    >
      <video
        src="/static/img/video.mp4"
        className={` absolute inset-0 h-full w-full max-w-[1600px] mx-auto  transition-all duration-300  rounded-2xl object-cover  -z-10`}
        autoPlay
        loop
        muted
        playsInline
        controls={false}
      ></video>

      <div
        className={`relative text-center flex justify-center transition-all duration-300  items-center w-full mx-auto`}
        // style={{
        //   paddingBottom: "max(2.5vw , 1.2rem)",
        //   paddingLeft: "max(2.5vw, 0.8rem)",
        // }}
      >
        <div
          className={` flex flex-col gap-5 rounded-2xl   !h-fit  w-fit items-center justify-center`}
        >
          <div className="w-fit">
            <div
              className="font-normal text-white md:mb-5 font-playfair w-fit"
              style={{
                fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
                marginBottom: "max(.75rem , .75vw)",
                lineHeight: "clamp(2rem, 4.6vw, 3.2rem)",
              }}
            >
              Redefining <i>experiential </i> travel
            </div>

            <Link
              href={"/package"}
              className="not-italic font-normal text-white border-[0.6px] sm:border border-white rounded-[10px] sm:rounded-[15px] flex gap-2 w-fit p-2  sm:p-3 justify-center items-center z-[99] mx-auto"
              style={{
                fontSize: "clamp(0.7rem, 1.5vw, 0.9rem)",
                lineHeight: "clamp(1rem, 1.5vw, 1.4rem)",
              }}
            >
              <span>Enter Our Playgrond</span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 28 28"
                fill="none"
              >
                <path
                  d="M16.2009 11.5906C17.4549 12.6137 18.082 13.1251 18.082 14C18.082 14.8749 17.4549 15.3864 16.2009 16.4094C15.8547 16.6919 15.5114 16.9577 15.1958 17.1793C14.919 17.3737 14.6055 17.5747 14.2809 17.7721C13.0298 18.5329 12.4042 18.9133 11.8432 18.4921C11.2821 18.071 11.2311 17.1892 11.1291 15.4259C11.1003 14.9272 11.082 14.4383 11.082 14C11.082 13.5617 11.1003 13.0729 11.1291 12.5741C11.2311 10.8108 11.2821 9.92905 11.8432 9.50787C12.4042 9.08669 13.0298 9.4671 14.2809 10.2279C14.6055 10.4253 14.919 10.6264 15.1958 10.8207C15.5114 11.0423 15.8547 11.3082 16.2009 11.5906Z"
                  stroke="white"
                  stroke-width="1.75"
                />
                <path
                  d="M8.16536 3.89413C9.88138 2.90147 11.8737 2.33334 13.9987 2.33334C20.442 2.33334 25.6654 7.55668 25.6654 14C25.6654 20.4433 20.442 25.6667 13.9987 25.6667C7.55537 25.6667 2.33203 20.4433 2.33203 14C2.33203 11.875 2.90016 9.88268 3.89282 8.16667"
                  stroke="white"
                  stroke-width="1.75"
                  stroke-linecap="round"
                  className="origin-center animate-spin"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSec;
