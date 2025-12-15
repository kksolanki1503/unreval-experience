"use client";
// import React, { useState, useEffect } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import "./embla.css";
import { useSearchParams } from "next/navigation";

const tripItenaries = [
  {
    name: "indonesia",
    images: [
      "/triphighlight/indonesia/1.png",
      "/triphighlight/indonesia/2.png",
      "/triphighlight/indonesia/3.png",
      "/triphighlight/indonesia/4.png",
      "/triphighlight/indonesia/5.png",
      "/triphighlight/indonesia/6.png",
      "/triphighlight/indonesia/7.png",
      "/triphighlight/indonesia/8.png",
      "/triphighlight/indonesia/9.png",
    ],
  },
  {
    name: "vietnam",
    images: [
      "/triphighlight/vietnam/1.png",
      "/triphighlight/vietnam/2.png",
      "/triphighlight/vietnam/3.png",
      "/triphighlight/vietnam/4.png",
      "/triphighlight/vietnam/5.png",
      "/triphighlight/vietnam/1.png",
      "/triphighlight/vietnam/2.png",
      "/triphighlight/vietnam/3.png",
      "/triphighlight/vietnam/4.png",
      "/triphighlight/vietnam/5.png",
    ],
  },
  {
    name: "italy",
    images: [
      "/triphighlight/italy/1.png",
      "/triphighlight/italy/2.png",
      "/triphighlight/italy/3.png",
      "/triphighlight/italy/4.png",
      "/triphighlight/italy/5.png",
      "/triphighlight/italy/6.png",
      "/triphighlight/italy/7.png",
      "/triphighlight/italy/8.png",
      "/triphighlight/italy/9.png",
    ],
  },
  {
    name: "switzerland",
    images: [
      "/triphighlight/switzerland/1.png",
      "/triphighlight/switzerland/2.png",
      "/triphighlight/switzerland/3.png",
      "/triphighlight/switzerland/4.png",
      "/triphighlight/switzerland/5.png",
      "/triphighlight/switzerland/6.png",
      "/triphighlight/switzerland/7.png",
      "/triphighlight/switzerland/8.png",
      "/triphighlight/switzerland/9.png",
      "/triphighlight/switzerland/10.png",
    ],
  },
  {
    name: "french",
    images: [
      "/triphighlight/french/1.png",
      "/triphighlight/french/2.png",
      "/triphighlight/french/3.png",
      "/triphighlight/french/4.png",
      "/triphighlight/french/5.png",
      "/triphighlight/french/6.png",
      "/triphighlight/french/7.png",
    ],
  },
  {
    name: "india",
    images: [
      "/triphighlight/india/1.png",
      "/triphighlight/india/2.png",
      "/triphighlight/india/3.png",
      "/triphighlight/india/4.png",
      "/triphighlight/india/5.png",
      "/triphighlight/india/6.png",
      "/triphighlight/india/7.png",
      "/triphighlight/india/8.png",
      "/triphighlight/india/9.png",
    ],
  },
];

const TripHighlights = () => {
  const searchParams = useSearchParams();
  let placeName = searchParams.get("place");
  // console.log(placeName, "place---------------");
  const emblaOptions = { loop: true, direction: "ltr" };
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false, startDelay: 0 }),
  ]);
  return (
    <>
      <div>
        <div
          className="mx-auto text-center text-gray-900 font-playfair text-[38px] mb-[40px] sm:mb-[60px] uppercase"
          style={{
            fontSize: "clamp(2.1rem,4.5vw,4.2rem)",
            lineHeight: "clamp(2.1rem,4.5vw,4.2rem)",
          }}
        >
          trip Must-<span className="italic text-[#FF0042]">do’s</span>
        </div>

        <div className="embla">
          <div className="embla__viewport" ref={emblaRef}>
            {/* <div className="items-center gap-6 embla__container"> */}
            {tripItenaries
              .filter((trip) => trip.name === placeName)
              .map((trip, index) => {
                return (
                  <div
                    key={index}
                    className="items-center gap-6 embla__container"
                  >
                    {trip.images.map((data, index) => {
                      return (
                        <div
                          key={index}
                          className={`relative shrink-0 w-[200px] md:w-[280px] overflow-hidden ${
                            index === trip.images.length - 1 ? "mr-5" : ""
                          }`}
                        >
                          <Image
                            src={data}
                            alt={`trip-highlight-${index + 1}`}
                            width={340}
                            height={index % 2 == 0 ? 406 : 328}
                            className="object-cover"
                          />
                        </div>
                      );
                    })}
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default TripHighlights;
