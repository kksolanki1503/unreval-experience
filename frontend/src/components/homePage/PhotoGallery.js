"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";
import forest from "../../../public/static/img/forest.png";
import mountain from "../../../public/static/img/mountain.png";
import lake from "../../../public/static/img/lake.png";
import road from "../../../public/static/img/road.png";
import "./photo.css";
import useMediaQuery from "@mui/material/useMediaQuery";
import Loading from "../common/loading/Loading";

import photoGallay1 from "../../../public/homepage/photogallary1.jpg";
import photoGallay2 from "../../../public/homepage/photogallary2.jpg";
import photoGallay3 from "../../../public/homepage/photogallary3.jpg";
import photoGallay4 from "../../../public/homepage/photogallary4.jpg";
import styled from "styled-components";
import { dm_sans, gersy, playfair } from "@/app/layout";

const imageArr = [photoGallay1, photoGallay2, photoGallay3, photoGallay4];

const PhotoGallery = () => {
  // console.log(isVisible, "isVisible");
  const HomepageCarousal = styled.div`
    .swiper {
      width: 100%;
      height: 100%;
    }

    .swiper-slide {
      text-align: center;
      font-size: 18px;
      background: #fff;

      /* Center slide text vertically */
      display: flex;
      justify-content: center;
      align-items: center;
      /* z-index: 10000; */
    }

    .swiper-slide img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .swiper {
      margin-left: auto;
      margin-right: auto;
    }

    .swiper-pagination-bullet {
      background-color: #d9d9d9;
      opacity: 1;
      width: 10px;
      height: 10px;
    }

    .swiper-pagination-bullet-active {
      background-color: #f00;
      opacity: 1;
    }

    .swiper-button-next,
    .swiper-button-prev {
      color: white;
      transform: scale(0.5);
      background-color: black;
      border-radius: 100%;
      font-size: 4px !important;
      padding: 50px;
    }

    @media (max-width: 768px) {
      .swiper-button-next,
      .swiper-button-prev {
        transform: scale(0.4);
        padding: 40px;
      }
    }
  `;
  const [isSwiperReady, setIsSwiperReady] = useState(false);

  const matches = useMediaQuery("(min-width:600px)");
  return (
    <>
      <div
        className={`flex flex-col gap-[20px] md:gap-[60px] transform transition-all duration-700 relative mb-[70px] mt-[60px] md:mt-[100px]  
         
          `}
      >
        <div className="flex flex-col items-start justify-between gap-5 md:gap-10 md:flex-row">
          <h3
            className="font-normal uppercase font-gersy basis-1 grow"
            style={{
              fontSize: "clamp(1.5rem, 2.5vw, 2.5rem)",
              // marginBottom: "max(.75rem , .75vw)",
              lineHeight: "clamp(1.7rem, 3vw, 3rem)",
            }}
          >
            FROM JUNGLE ESCAPES TO HELI SKIING,
            <span className="block">FIND YOUR NEXT TRIP</span>
          </h3>
          <h3
            className={`  text-[#121B26] font-normal text-[15px] md:text-[19px] md:leading-[28px] font-dmSans basis-1 grow`}
          >
            At Unravel, we believe travel should be more than just a
            destination, or the journey. It’s your story, told on a global
            stage. Our meticulously curated itineraries are designed to align
            perfectly with your preferences. With just one step, we’ll help you
            embark on a seamless and extraordinary experience.
          </h3>
        </div>
        {matches ? (
          <>
            <div className="items-stretch justify-between gallery">
              <div className={` item large w-[45%]`}>
                <Image
                  src={forest}
                  alt="Forest"
                  layout="responsive"
                  className="!h-full object-cover"
                />
              </div>
              <div className="item large item2 w-[30%]">
                <Image
                  src={mountain}
                  alt="Mountains"
                  layout="responsive"
                  className="!h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between gap-4 w-[25%]">
                <div className="item small">
                  <Image src={lake} alt="Lake" layout="responsive" />
                </div>
                <div className="item small">
                  <Image src={road} alt="Road" layout="responsive" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="relative ">
            {!isSwiperReady && (
              <div className="flex items-center justify-center w-full h-[320px] ">
                <Loading />
              </div>
            )}
            <HomepageCarousal>
              <Swiper
                onInit={() => setIsSwiperReady(true)}
                slidesPerView={1}
                spaceBetween={10}
                loop={true}
                pagination={{
                  clickable: true,
                }}
                // navigation={true}
                modules={[Pagination]}
                className={`select-none  ${isSwiperReady ? "" : "hidden"} `}
              >
                {imageArr.map((data, index) => {
                  return (
                    <SwiperSlide
                      className={`!bg-transparent  transition duration-300 flex items-start `}
                      key={index}
                    >
                      <div className="relative aspect-auto h-[320px]">
                        <Image
                          src={data}
                          alt="image"
                          // layout="fill"
                          className="object-contain rounded-[10px]"
                        />
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </HomepageCarousal>
          </div>
        )}
        <div className="absolute z-[-1] top-[100%] sm:-translate-y-[8vw] customBreakPoint1600:-translate-y-[140px]  -translate-y-[5vw]">
          <Image
            src={"/static/img/Union.png"}
            alt="union-arrow"
            width={1600}
            height={100}
          />
        </div>
      </div>
    </>
  );
};

export default PhotoGallery;

//  max-[355px]:bottom-[-6%] max-[526px]:bottom-[-9%] bottom-[-15%] sm:bottom-[-15%] !w-[90%] md:!w-[70%] xl:!w-[70%]
