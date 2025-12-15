"use client";
import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import useBreakpoint from "../Hooks/useBreakPoints";
import { useRouter } from "next/navigation";

const countries = [
  { name: "Indonesia", img: "/carousal/1.png", title: "indonesia" },
  { name: "FRANCE", img: "/carousal/2.png", title: "french" },
  { name: "Italy", img: "/carousal/3.png", title: "italy" },
  { name: "Swiss", img: "/carousal/4.png", title: "switzerland" },
  { name: "Vietnam", img: "/carousal/5.png", title: "vietnam" },
  { name: "India", img: "/carousal/6.png", title: "india" },
];

const ScrollingEffect = () => {
  const router = useRouter();
  const breakpoint = useBreakpoint();
  const fixedDivRef = useRef();
  const targetDivRef = useRef();
  const countryRefs = useRef([]);
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [currentImage, setCurrentImage] = useState("");
  const [dynamicHeight, setDynamicHeight] = useState();

  useEffect(() => {
    // breakpoint === "xl"
    //   ? 340
    //   : breakpoint === "lg"
    //   ? 300
    //   : breakpoint === "md"
    //   ? 260
    //   : 220;

    if (breakpoint === "xl") {
      setDynamicHeight(340);
    } else if (breakpoint === "lg") {
      setDynamicHeight(300);
    } else if (breakpoint === "md") {
      setDynamicHeight(260);
    } else {
      setDynamicHeight(220);
    }
  }, [breakpoint]);
  // console.log(dynamicHeight, "dynamic heigth");
  const checkIntersection = () => {
    if (fixedDivRef.current && targetDivRef.current) {
      const fixedRect = fixedDivRef.current.getBoundingClientRect();
      const targetRect = targetDivRef.current.getBoundingClientRect();

      // const isOverlapping = !(
      //   fixedRect.bottom < targetRect.top ||
      //   fixedRect.top > targetRect.bottom ||
      //   fixedRect.right < targetRect.left ||
      //   fixedRect.left > targetRect.right
      // );

      // setIsIntersecting(isOverlapping);

      countryRefs.current.forEach((countryRef, index) => {
        if (countryRef) {
          const countryRect = countryRef.getBoundingClientRect();

          // Check if the country div is intersecting with the fixed div
          const isIntersecting = !(
            fixedRect.bottom < countryRect.top ||
            fixedRect.top > countryRect.bottom ||
            fixedRect.right < countryRect.left ||
            fixedRect.left > countryRect.right
          );

          if (isIntersecting) {
            setCurrentImage(index);
          }
        }
      });
    }
  };

  console.log(dynamicHeight, "dynamic height");

  useEffect(() => {
    if (dynamicHeight >= 260) {
      window.addEventListener("scroll", checkIntersection);
    }

    // Run on component mount to set initial state
    checkIntersection();

    return () => {
      window.removeEventListener("scroll", checkIntersection);
    };
  }, [dynamicHeight]);

  // Observer for the entire list container
  // console.log(isIntersecting, "isIntersecting");
  // console.log(currentImage, "currImage");
  return (
    <div className="relative flex flex-col items-center scroll-smooth">
      <div
        className={`sticky top-[200px] fixedImage rounded-md overflow-hidden  mx-auto max-md:hidden  ${
          isIntersecting ? "block" : "block"
        }`}
        ref={fixedDivRef}
      >
        <div
          className="flex flex-col duration-700  ease-in-out w-[160px] h-[220px] md:w-[180px] md:h-[260px] lg:h-[300px] lg:w-[240px] customBreakPoint:w-[260px] customBreakPoint:h-[340px]   relative rounded-md imageSize"
          style={{
            transform: `translateY(-${currentImage * dynamicHeight}px)`,
          }}
        >
          {countries.map((data, index) => {
            return (
              <Image
                key={index}
                src={data.img}
                onClick={() => router.push(`/cmspackage?place=${data.title}`)}
                alt="Country"
                // layout="responsive"
                width={500}
                height={540}
                className="object-fill h-full rounded-md cursor-pointer shrink-0"
                priority
              />
            );
          })}
        </div>
      </div>

      {/* Country List Container */}
      <div className="w-full my-10" ref={targetDivRef}>
        {countries.map((country, index) => (
          <div
            ref={(el) => (countryRefs.current[index] = el)}
            key={country.name}
            className="flex items-center justify-center w-full font-bold text-center uppercase max-md:text-[58px] countryName py-[10px] font-gersy flex-col"
            // style={{
            //   height: "200px",
            // }}
          >
            {country.name}

            <div className="md:hidden">
              <Image
                key={index}
                src={country.img}
                onClick={() =>
                  router.push(`/cmspackage?place=${country.title}`)
                }
                alt="Country"
                // layout="responsive"
                width={325}
                height={387}
                className="object-fill h-full rounded-md shrink-0"
                priority
              />
            </div>

            {/* {dynamicHeight <= 260 ? country.name.slice(0, 3) : country.name} */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingEffect;
