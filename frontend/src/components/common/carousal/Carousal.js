"use client";
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation } from "swiper/modules";
import { useRouter } from "next/navigation";
// import "./style.css";
// import CarousalCard from "@/components/homePage/cards/CarousalCard";
import Loading from "../loading/Loading";
import styled from "styled-components";
// import { useIntersectionObserver } from "@/components/Hooks/useInteractionObserver";
import Image from "next/image";
// import useBreakpoint from "@/components/Hooks/useBreakPoints";
import Link from "next/link";

const Carousal = ({ title }) => {
  const router = useRouter();
  const HomepageCarousal = styled.div`
    // background-color: red;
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
  const carousalArr = [
    {
      id: 1,
      image: "/carousal/1.png",
      title: "indonesia",
    },
    {
      id: 2,
      image: "/carousal/2.png",
      title: "french",
    },
    {
      id: 3,
      image: "/carousal/3.png",
      title: "italy",
    },
    {
      id: 4,
      image: "/carousal/4.png",
      title: "switzerland",
    },
    {
      id: 5,
      image: "/carousal/5.png",
      title: "vietnam",
    },
    {
      id: 6,
      image: "/carousal/6.png",
      title: "india",
    },
  ];
  const [isSwiperReady, setIsSwiperReady] = useState(false);

  return (
    <div className={`relative   transform transition-all duration-700`}>
      {true && (
        <div
          className="mx-auto text-center text-gray-900 font-playfair text-[38px] my-[32px] flex w-fit items-center"
          style={{
            fontSize: "clamp(2.1rem,4.5vw,4.7rem)",
            lineHeight: "clamp(2.1rem,4.5vw,4.7rem)",
          }}
        >
          our <span className="text-[#FF0042] italic">experiences</span>
          {/* <Image
            src={"/icons/location.png"}
            width={40}
            height={40}
            className="max-[840px]:w-[60px] max-[840px]:h-[60px] md:w-12 md:h-12 !w-7 !h-7"
          /> */}
        </div>
      )}
      {!isSwiperReady && (
        <div className="flex items-center justify-center w-full h-20">
          <Loading />
        </div>
      )}

      <HomepageCarousal>
        <Swiper
          onInit={() => setIsSwiperReady(true)}
          slidesPerView={1}
          spaceBetween={10}
          // loop={true}
          // pagination={{
          //   // clickable: true,
          //   // enabled: breakPoint === "sm" ? false : true,
          // }}
          navigation={true}
          modules={[Navigation]}
          className={`select-none  ${isSwiperReady ? "" : "hidden"} `}
          breakpoints={{
            500: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            600: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
        >
          {carousalArr.map((data, index) => {
            return (
              <SwiperSlide
                className={`relative !bg-transparent  transition duration-300 flex items-start `}
                key={index}
              >
                <Image
                  className="cursor-pointer"
                  onClick={() => router.push(`/cmspackage?place=${data.title}`)}
                  src={data.image}
                  width={447}
                  height={532}
                  alt="image"
                />
              </SwiperSlide>
            );
          })}
          <Link
            href={"/package"}
            className="mx-auto flex w-fit text-center font-dmSans text-[#FF0042] text-[20px]  leading-[28px] underline mt-4 cursor-pointer"
          >
            view all
          </Link>
        </Swiper>
      </HomepageCarousal>
    </div>
  );
};
export default Carousal;
