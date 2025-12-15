"use client";
// import Loading from "@/components/common/loading/Loading";
// import { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Navigation } from "swiper/modules";
import newCarouselImage from "../../../../public/homepage/carousalhomepagenew.png";
import Image from "next/image";
// import { useIntersectionObserver } from "@/components/Hooks/useInteractionObserver";

const carousalData = [
  "/almostthere/10.svg",
  "/almostthere/11.svg",
  "/almostthere/12.svg",
];
const Carousal2new = () => {
  // const [isSwiperReady, setIsSwiperReady] = useState(false);
  return (
    <div className={`transform transition-all duration-700 `}>
      {true && (
        <div className="mb-[32px]">
          <div
            className="mx-auto text-center text-gray-900 font-playfair text-[38px]  flex gap-2 items-center w-fit"
            style={{
              fontSize: "clamp(2.1rem,4.5vw,4.7rem)",
              lineHeight: "clamp(2.1rem,4.5vw,4.7rem)",
            }}
          >
            almost <span className="text-[#FF0042] italic">there! </span>
            {/* <Image
              src={"/icons/face.png"}
              width={40}
              height={40}
              className="max-[840px]:w-[60px] max-[840px]:h-[60px] md:w-12 md:h-12 !w-8 !h-8 "
            /> */}
          </div>

          <span className="block mx-auto text-center font-playfair lowercase text-[14px] sm:text-[25px]">
            We’ve got something exciting coming your way
          </span>
        </div>
      )}
      <div className=" flex gap-[30px]  max-sm:justify-center items-center max-sm:flex-wrap">
        {carousalData.map((data, index) => {
          return (
            <div key={index} className="">
              <Image
                src={data}
                alt="image"
                width={447}
                height={532}
                // layout="fill"
                className="object-contain "
              />
            </div>
          );
        })}

        {/* <Swiper
          onInit={() => setIsSwiperReady(true)}
          slidesPerView={1}
          spaceBetween={10}
          loop={true}
       
          className={`select-none  ${isSwiperReady ? "" : "hidden"} `}
          breakpoints={{
            400: {
              slidesPerView: 2,
              spaceBetween: 10,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 10,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 10,
            },
            1200: {
              slidesPerView: 4,
              spaceBetween: 10,
            },
          }}
        >
          {Array(6)
            .fill(0)
            .map((data, index) => {
              return (
                <SwiperSlide
                  className={`!bg-transparent  transition duration-300 flex items-start `}
                  key={index}
                >
                  <div className="relative border border-black/30 md:w-auto">
                    <Image
                      src={newCarouselImage}
                      alt="image"
                      // layout="fill"
                      className="object-contain "
                    />
                  </div>
                </SwiperSlide>
              );
            })}
        </Swiper> */}
      </div>
    </div>
  );
};
export default Carousal2new;
