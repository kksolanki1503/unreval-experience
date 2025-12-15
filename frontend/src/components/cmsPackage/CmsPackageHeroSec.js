"use client";
import React, { useCallback, useEffect, useState } from "react";
// import styles from "./aboutHero.module.css";
import Image from "next/image";
// import StarRoundedIcon from "@mui/icons-material/StarRounded";
import FmdGoodRoundedIcon from "@mui/icons-material/FmdGoodRounded";
import AssistantPhotoRoundedIcon from "@mui/icons-material/AssistantPhotoRounded";
import DirectionsBusFilledRoundedIcon from "@mui/icons-material/DirectionsBusFilledRounded";
import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import CottageRoundedIcon from "@mui/icons-material/CottageRounded";
import ApartmentRoundedIcon from "@mui/icons-material/ApartmentRounded";
import Loading from "../common/loading/Loading";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

import cmfPackageImage from "../../../public/cmspackage/cmfPackagetestImage.jpg";
import styled from "styled-components";
import { useStore } from "@/context/Store";
import Link from "next/link";
const imageArr = [
  cmfPackageImage,
  cmfPackageImage,
  cmfPackageImage,
  cmfPackageImage,
];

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
const CmsPackageHero = ({ generatePdf, downlaodLoading, packageData }) => {
  const { setBookingDetails } = useStore();
  const CmsPackageCarousalCss = styled.div`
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
  // const [isScroll, setIsScroll] = useState(false);
  const [isSwiperReady, setIsSwiperReady] = useState(false);
  // const [showTooltip, setShowTooltip] = useState(false);

  // const handleMouseEnter = useCallback(() => {
  //   setShowTooltip(true);
  // }, []);

  // const handleMouseLeave = useCallback(() => {
  //   setShowTooltip(false);
  // }, []);

  // let isHovered = false;

  const dynamicColor = packageData.package_mode_color;

  useEffect(() => {
    setBookingDetails((prev) => ({
      ...prev,
      packageData,
    }));
  }, [packageData]);

  return (
    <CmsPackageCarousalCss>
      <div className="w-full group/main mt-[80px] sm:mt-[100px]">
        <div className="flex flex-col gap-4 2xl:gap-8 md:gap-6 md:flex-row">
          <div className="relative col-start-1 col-end-3  aspect-square w-full md:w-[40%] rounded-[22px] overflow-hidden">
            {!isSwiperReady && (
              <div className="flex items-center justify-center w-full h-full ">
                <Loading />
              </div>
            )}

            <Swiper
              onInit={() => setIsSwiperReady(true)}
              slidesPerView={1}
              spaceBetween={10}
              loop={true}
              pagination={{
                clickable: true,
              }}
              navigation={true}
              modules={[Pagination, Navigation]}
              className={`select-none    ${isSwiperReady ? "" : "hidden"} `}
            >
              {imageArr.map((data, index) => {
                return (
                  <SwiperSlide
                    className={` w-full  relative !bg-transparent  transition duration-300 flex items-start `}
                    key={index}
                  >
                    <div className="w-full aspect-auto">
                      <Image
                        src={data}
                        alt="image"
                        layout="responsive"
                        className="object-cover rounded-[10px]"
                      />
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          <div
            className={`col-start-3 col-end-6 w-full md:w-[60%] duration-300 !ease-in-out transition-all  p-4 rounded-[10px] flex flex-col justify-center`}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = `${
                dynamicColor + "47"
              } 0px 0.602187px 3.01094px -0.416667px, ${
                dynamicColor + "5D"
              } 0px 2.28853px 11.4427px -0.833333px, ${
                dynamicColor + "BF"
              } 0px 10px 50px -1.25px, ${dynamicColor + "26"} 0px 0px 0px 1px`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = `none`;
            }}

            // style={{
            //   boxShadow: `0px 1px 10px ${dynamicColor}`, // Replace `dynamicColor` with your variable
            // }}
          >
            <div className="font-gersy 2xl:text-[45px] md:text-[40px] text-[28px] font-normal  leading-[30px] text-black max-md:mb-2">
              {packageData?.package_heading}
            </div>
            <div
              className={` 2xl:text-[30px] md:text-[25px] text-[17px] font-normal md:leading-[58px] leading-[10px]  max-md:mb-2 text-[#FF0042]`}
            >
              {packageData?.package_sub_heading}
            </div>

            <div className="relative flex items-center mb-4 group w-fit">
              <div
                className={`transition-all  border-2 rounded-[8px]  2xl:text-[24px] md:text-[20px] text-[15px] font-normal 2xl:leading-[44px] md:leading-[40px] leading-[30px] w-fit px-2  mb-2  2xl:mt-1 hover:pr-7 duration-300 font-playfair`}
                style={{
                  borderColor: dynamicColor,
                  boxShadow: `none`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `${
                    dynamicColor + "47"
                  } 0px 0.602187px 3.01094px -0.416667px, ${
                    dynamicColor + "5D"
                  } 0px 2.28853px 11.4427px -0.833333px, ${
                    dynamicColor + "BF"
                  } 0px 10px 50px -1.25px, ${
                    dynamicColor + "26"
                  } 0px 0px 0px 1px`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `none`;
                }}
              >
                mood:{" "}
                <span className="italic" style={{ color: `${dynamicColor}` }}>
                  {packageData?.package_mode}
                </span>
              </div>

              <div
                className={`absolute top-full left-0 p-4 bg-white shadow-lg rounded-lg w-64 transition-all duration-300 ease-in-out z-10 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0  opacity-0 invisible -translate-y-4 `}
              >
                <div className="absolute w-4 h-4 transform rotate-45 bg-white -top-2 left-6 " />
                <h3 className="mb-2 font-bold">Perfect for:</h3>

                <div className="mt-3 text-sm text-gray-600">
                  {packageData?.package_popup}
                </div>
              </div>
            </div>
            {packageData?.package_mrp ? (
              <div className="flex flex-col">
                <div className="2xl:text-[22px] md:text-[18px] text-[17px] uppercase">
                  From
                </div>
                <div className="flex flex-col items-start gap-1">
                  <div className="font-bold 2xl:text-[40px] md:text-[35] text-[27px] 2xl:leading-[58px] md:leading-[40px] leading-[30px]">
                    ₹{packageData?.package_mrp} /- per person
                  </div>

                  <div className="mb-2 text-sm">
                    * Price is based on two traveling together—because trips are
                    better with company!
                  </div>
                </div>
              </div>
            ) : (
              <div className="font-bold 2xl:text-[40px] md:text-[35] text-[27px] 2xl:leading-[58px] md:leading-[40px] leading-[30px] capitalize">
                On request basis only
              </div>
            )}

            {/* <div className="flex items-end py-3 mb-2 md:text-[15px] text-[14px]">
              <div className="line-clamp-3 w-[85%] ">
                {" "}
                If lush landscapes are enough to bring a tear to your eye, then
                British Columbia & Alberta will see you weeping. We&apos;ll
                start in the charming village of Whistler, weaving on to the
                likes of the Lillooet Mountain Range, Jasper, & Banff, before
                finally landing
              </div>
              <div className="font-semibold underline text-nowrap">
                Read more
              </div>
            </div> */}

            <div className="border-t border-black/20"></div>

            <div className="flex flex-wrap gap-4 py-5 md:max-w-[90%]">
              <div className="flex items-center gap-2 ">
                <Image
                  src={"/cmspackage/start.png"}
                  alt="transfer"
                  width={50}
                  height={50}
                />

                <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                  Start:{packageData?.package_start_location}
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* <div className="">
                  {<AssistantPhotoRoundedIcon className="size-4" />}
                </div> */}
                <Image
                  src={"/cmspackage/end.png"}
                  alt="transfer"
                  width={50}
                  height={50}
                />
                <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                  End:{packageData?.package_end_location}
                </div>
              </div>

              {packageData?.package_coach && (
                <div className="flex items-center gap-2">
                  {packageData?.package_location !== "india" ? (
                    <Image
                      src={"/cmspackage/transfer.png"}
                      alt="coach"
                      width={50}
                      height={50}
                    />
                  ) : (
                    <Image
                      src={"/cmspackage/indiancoach.png"}
                      alt="coach"
                      width={50}
                      height={50}
                    />
                  )}

                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_coach}
                  </div>
                </div>
              )}
              {packageData?.package_total_nights && (
                <div className="flex items-center gap-1">
                  <Image
                    src={"/cmspackage/non.png"}
                    alt="coach"
                    width={50}
                    height={50}
                    className=""
                  />
                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_total_nights}
                  </div>
                </div>
              )}
              {packageData?.package_total_nights2 && (
                <div className="flex items-center gap-1">
                  <Image
                    src={"/cmspackage/non.png"}
                    alt="coach"
                    width={50}
                    height={50}
                    className=""
                  />
                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_total_nights2}
                  </div>
                </div>
              )}
              {packageData?.package_total_nights3 && (
                <div className="flex items-center gap-1">
                  <Image
                    src={"/cmspackage/non.png"}
                    alt="coach"
                    width={50}
                    height={50}
                    className=""
                  />
                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_total_nights3}
                  </div>
                </div>
              )}

              {packageData?.package_special_stay && (
                <div className="flex items-center gap-1">
                  {/* <div className="">
                    {<CottageRoundedIcon className="size-4" />}
                  </div> */}
                  <Image
                    src={"/cmspackage/non.png"}
                    alt="coach"
                    width={50}
                    height={50}
                    className=""
                  />
                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_special_stay}
                  </div>
                </div>
              )}

              {packageData?.package_stay && (
                <div className="flex items-center gap-1">
                  {packageData?.package_stay.includes("Elite") ? (
                    <Image
                      src={"/cmspackage/Accommodation.png"}
                      width={50}
                      height={50}
                      alt="elite + stays"
                    />
                  ) : packageData?.package_stay.includes("Select") ? (
                    <Image
                      src={"/cmspackage/selectaccomodation.png"}
                      width={50}
                      height={50}
                      alt="elite + stays"
                    />
                  ) : (
                    <Image
                      src={"/cmspackage/experience.png"}
                      width={50}
                      height={50}
                      alt="elite + stays"
                    />
                  )}

                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_stay}
                  </div>
                </div>
              )}
              {packageData?.package_train && (
                <div className="flex items-center gap-1">
                  <Image
                    src={"/cmspackage/swissrailpass.png"}
                    width={50}
                    height={50}
                    alt="rail pass"
                  />
                  <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                    {packageData?.package_train}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-black/20"></div>

            {/* <div className="flex flex-wrap justify-start gap-2 mt-6">
              <div className="2xl:text-[15px] md:text-[14px] text-[13px] ">
                Read What Our Customer Says
              </div>
              <div className="flex items-center gap-2 h-fit">
                <div className="2xl:text-[16px] md:text-[14px] text-[13px]">
                  <StarRoundedIcon color="error" className="" />
                </div>
                <div className="2xl:text-[16px] md:text-[14px] text-[13px]">
                  4.7/5
                </div>
                <div className="md:text-[12px] text-[10px] underline">
                  (155 Reviews)
                </div>
              </div>
            </div> */}

            <div className="flex md:text-[12px] text-[10px] gap-x-8 gap-y-4 max-md:flex-wrap mt-4">
              <div>
                <Link href={"/booking"}>
                  <button className="px-9 py-4 font-bold bg-[#FF0042] text-[12px] text-white rounded-[10px] cursor-pointer">
                    BLOCK FOR FREE
                  </button>
                </Link>
                <div className="mt-2 text-start">* taxes excluded</div>
              </div>

              {/* <button
                disabled={downlaodLoading}
                className="px-4 py-4 cursor-pointer font-bold text-[12px] text-[#F00] bg-transparent border border-[#F00] rounded-[10px] h-fit"
                onClick={generatePdf}
              >
                {downlaodLoading ? (
                  "Downloading... "
                ) : (
                  <div>DOWNLOAD ITINERARY</div>
                )}
             
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </CmsPackageCarousalCss>
  );
};

export default CmsPackageHero;
