"use client";
import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Card from "../cards/card";
import Image from "next/image";
import styled from "styled-components";

const EmblaCarousel = () => {
  useEffect(() => {}, []);
  const emblaOptions = { loop: true, direction: "ltr" };
  const [emblaRef] = useEmblaCarousel(emblaOptions, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false, startDelay: 0 }),
  ]);
  const [emblaRef2] = useEmblaCarousel({ loop: true, direction: "rtl" }, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false, startDelay: 0 }),
  ]);

  const [emblaRef3] = useEmblaCarousel({ loop: true, direction: "ltr" }, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false, startDelay: 0 }),
  ]);
  const text1 = [
    "INDONESIA",
    "/homepage/radio.svg",
    " FRENCH ALPS",
    "/homepage/radio.svg",
    "INDONESIA",
    "/homepage/radio.svg",
    " FRENCH ALPS",
    "/homepage/radio.svg",
  ];

  const text2 = [
    " ITALY ",
    "/homepage/tant.svg",
    "SWITZERLAND",
    "/homepage/tant.svg",
    "ITALY",
    "/homepage/tant.svg",
    "SWITZERLAND",
    "/homepage/tant.svg",
  ];

  const text3 = [
    "RANTHAMBORE",
    "/homepage/beach.svg",
    "VIETNAM",
    "/homepage/beach.svg",
    "RANTHAMBORE",
    "/homepage/beach.svg",
    "VIETNAM",
    "/homepage/beach.svg",
  ];

  return (
    // <HomepageMovingTextCss>
    <div className="flex flex-col gap-4 uppercase md:gap-0 mt-[50px]">
      <div className="!h-full">
        <div className="!h-full embla__viewport" ref={emblaRef}>
          <div className="!h-full  embla__container !flex  !items-center">
            {text1.map((data, index) => {
              if (data.includes("homepage")) {
                return (
                  <div
                    className=" embla__slide !flex  !items-center"
                    key={index}
                  >
                    <div className="flex items-center justify-center !h-full embla__slide__numberMovingText">
                      <div
                        className={`  md:w-[150px] w-[100px] md:!h-[70px] !h-[40px] `}
                      >
                        <Image
                          className="object-contain !relative w-full !h-full"
                          src={data}
                          alt="radio.svg"
                          layout="fill"
                        />
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <div className="embla__slide" key={index}>
                  <div className="embla__slide__numberMovingText">
                    <div
                      className={`text-[#000000] font-bold   text-nowrap`}
                      style={{
                        fontSize: "clamp(4rem, 16vw,10rem)",
                        lineHeight: "clamp(4rem, 16vw,10rem)",
                      }}
                    >
                      {data}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className=" embla_ltr">
        <div className=" embla_ltr__viewport" ref={emblaRef2}>
          <div className="embla_ltr__container !h-full !flex  !items-center">
            {text2.map((data, index) => {
              if (data.includes("homepage")) {
                // console.log("workign");
                return (
                  <div
                    className="flex items-center justify-center embla_ltr__slide "
                    key={index}
                  >
                    <div className=" flex items-center justify-center !h-full embla__slide__numberMovingText">
                      <div
                        className={`  md:w-[150px] w-[100px] md:!h-[70px] !h-[40px]`}
                      >
                        <Image
                          className="object-contain !relative w-full !h-full"
                          src={data}
                          width={100}
                          height={40}
                          alt="radio.svg"
                        />
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <div className="embla_ltr__slide" key={index}>
                  <div className="embla_ltr__slide__number">
                    <div
                      className={`text-[#000000] font-bold  text-nowrap`}
                      style={{
                        fontSize: "clamp(4rem, 16vw,10rem)",
                        lineHeight: "clamp(4rem, 16vw,10rem)",
                      }}
                    >
                      {data}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="embla">
        <div className="embla__viewport" ref={emblaRef3}>
          <div className="embla__container !h-full   !flex  !items-center">
            {text3.map((data, index) => {
              if (data.includes("homepage")) {
                return (
                  <div className="embla__slide" key={index}>
                    <div className="flex items-center justify-center !h-full embla__slide__numberMovingText">
                      <div
                        className={` md:w-[150px] w-[100px] md:!h-[70px] !h-[40px] `}
                      >
                        <Image
                          className="object-contain !relative w-full !h-full"
                          src={data}
                          width={100}
                          height={40}
                          alt="radio.svg"
                        />
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <div className="embla__slide" key={index}>
                  <div className="embla__slide__numberMovingText">
                    <div
                      className={`text-[#000000] font-bold  text-nowrap`}
                      style={{
                        fontSize: "clamp(4rem, 16vw,10rem)",
                        lineHeight: "clamp(4rem, 16vw,10rem)",
                      }}
                    >
                      {data}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
    // </HomepageMovingTextCss>
  );
};

export default EmblaCarousel;
