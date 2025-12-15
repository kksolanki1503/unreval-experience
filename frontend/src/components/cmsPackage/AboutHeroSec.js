"use client";
import React, { useEffect, useLayoutEffect, useState } from "react";
import styles from "./aboutHero.module.css";
import Image from "next/image";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import FmdGoodRoundedIcon from "@mui/icons-material/FmdGoodRounded";
import AssistantPhotoRoundedIcon from "@mui/icons-material/AssistantPhotoRounded";
import DirectionsBusFilledRoundedIcon from "@mui/icons-material/DirectionsBusFilledRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";

const yellowCardInfo = [
  { icon: FmdGoodRoundedIcon, text: "Start: Vancouver" },
  {
    icon: AssistantPhotoRoundedIcon,
    text: "End: Vancouver",
  },
  {
    icon: DirectionsBusFilledRoundedIcon,
    text: "Coach",
  },
  {
    icon: PeopleAltRoundedIcon,
    text: "Maximum 52 people",
  },
  {
    icon: CottageRoundedIcon,
    text: "2 nights in Special Stay",
  },
  {
    icon: ApartmentRoundedIcon,
    text: "8 nights in Hotels",
  },
];
const AboutHeroSec = () => {
  const [isScroll, setIsScroll] = useState(false);
  const [isAbsolute, setIsAbsolute] = useState(false);
  useLayoutEffect(() => {
    const checkScrollPosition = () => {
      if (window.scrollY > 2) {
        setIsAbsolute(true);
      } else {
        setIsAbsolute(false);
      }
    };

    // Check on initial render after scroll restoration
    setTimeout(() => {
      checkScrollPosition();
    }, 0); // Wait for the browser to restore scroll position

    // Add scroll event listener
    window.addEventListener("scroll", checkScrollPosition);

    // Cleanup event listener
    return () => {
      window.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 2);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <div className="relative flex justify-center w-full  h-[44dvh] md:h-[50vh]">
        <video
          className={`${
            isAbsolute || isScroll ? "absolute !top-[-14%]" : "fixed"
          } w-[98%] h-[53vh] md:h-[60vh] mx-auto top-[0.8%] sm:top-[1%] lg:top-[1.5%] rounded-2xl object-cover -z-10`}
          src="/static/img/video.mp4"
          autoPlay
          loop
          muted
          playsInline
          controls={false}
        ></video>

        <div
          className={`relative flex items-center justify-center h-[50vh] w-full top-0 left-0`}
        >
          <div
            className={`absolute top-[-40%] -z-[10] flex flex-col justify-center items-start px-10 gap-5 rounded-2xl left-0 ${styles.video} w-[99%] h-[50vh]`}
          >
            <div className="text-start md:top-[20%] md:left-[18%] flex justify-between w-full items-end flex-wrap pb-8">
              <div
                className={` font-medium  text-[40px] md:text-[56px] leading-8 sm:leading-10 md:leading-[58px] text-white mb-5 text-nowrap ${styles.responsiveRelativeSize}`}
              >
                Explore the World, Your Way: <h3> Tailored Travel Packages</h3>
              </div>
              <div className="py-2 px-4 md:p-5 bg-white h-fit rounded-[66.857px] text-[12px] md:text-[15.429px] font-[500] cursor-pointer ">
                Start Exploring {"->"}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col w-full gap-4 p-2 md:p-4 md:flex-row">
        <div className="md:w-[50%] w-full flex flex-col gap-4 items-stretch">
          <div className="flex flex-col justify-between gap-20 p-4 rounded-[17px] text-white bg-black w-full h-full flex-1">
            <div className="text-[40px]">Canada and the Rockies</div>
            <div className="flex pb-2">
              <div className="flex flex-col items-start flex-grow gap-2">
                <div className="text-[86px]">11</div>
                <div className="40px">days</div>
              </div>
              <div className="flex flex-col flex-grow gap-2">
                <div className="text-[86px]">1</div>
                <div className="40px">country</div>
              </div>
              <div className="flex flex-col flex-grow gap-2">
                <div className="text-[86px]">7</div>
                <div className="40px">cities</div>
              </div>
            </div>
          </div>
          <div className=" overflow-hidden rounded-[17px]   relative md:flex-1 h-[230px]">
            <Image
              className="object-cover object-center"
              src="/cmspackage/cardImage.jpg"
              layout="fill"
              // width={100}
              // height={100}
              alt="Card Image"
            />
          </div>
        </div>

        <div className="w-full md:w-[50%]">
          <div className="p-4 bg-[#FFF1D9] w-full rounded-[17px] flex  flex-col gap-4">
            <div className="flex flex-wrap justify-between">
              <div className="flex flex-col">
                <div className="md:text-[22.637px] text-[15px]">From</div>
                <div className="flex items-end gap-2">
                  <div className="font-bold md:text-[39.111px] text-[20px]">
                    $2609
                  </div>
                  <div className="md:text-[24.75px] text-[17px[]] line-through">
                    $3,275
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 h-fit">
                <div>
                  <StarRoundedIcon color="error" />
                </div>
                <div>4.7/5</div>
                <div>(155 Reviews)</div>
              </div>
            </div>

            <div className="border-t border-black/20"></div>

            <div className="flex flex-wrap gap-x-4">
              {yellowCardInfo.map((card, index) => {
                return (
                  <div key={index} className="flex items-center gap-1">
                    <div className="">{<card.icon className="size-4" />}</div>
                    <div className="text-[15.125px]">{card.text}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-end py-8">
              <div className="line-clamp-3 w-[90%] text-[15.5px]">
                {" "}
                If lush landscapes are enough to bring a tear to your eye, then
                British Columbia & Alberta will see you weeping. We&apos;ll
                start in the charming village of Whistler, weaving on to the
                likes of the Lillooet Mountain Range, Jasper, & Banff, before
                finally landing
              </div>
              <div className="underline text-[15.5px] font-semibold text-nowrap">
                Read more
              </div>
            </div>

            <div className="border-t border-black/20"></div>

            <div className="text-[23px] font-[700]">What&apos;s included</div>

            <div className="flex flex-wrap gap-x-4">
              {yellowCardInfo.map((card, index) => {
                return (
                  <div key={index} className="flex items-center gap-1">
                    <div className="">{<card.icon className="size-4" />}</div>
                    <div className="text-[15.125px]">{card.text}</div>
                  </div>
                );
              })}
            </div>

            <div className="flex text-[15.125px] gap-8 max-md:flex-wrap">
              <div className="px-8 py-4 font-bold bg-[#FF0042] text-white rounded-[10px]  ">
                VIEW DATES AND PRICES
              </div>
              <div className="px-8 py-4 font-bold text-black bg-transparent border border-black rounded-[10px]">
                REQUEST MORE INFO
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AboutHeroSec;
