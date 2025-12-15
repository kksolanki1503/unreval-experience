"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
const Data = [
  {
    title: "Seamless Travel, On Autopilot",
    des: "Our intelligent AI engineered bot keeps everything at your fingertips, From sharing your itinerary and booking confirmations to real-time travel updates, local recs, and on-ground support via Whatsapp,No stress, no digging through emails. Just pure, uninterrupted holiday mode.",
    img: "/whylookanywhere/1.png",
  },
  {
    title: "Luxury Meets Simplicity",
    des: "From ultra-luxury escapades to quick add-ons for travelers already on the move, we create experiences that are both grand and effortless.",
    img: "/whylookanywhere/2.png",
  },
  {
    title: "Exclusively Yours",
    des: "Every Unravel experience is designed to be deeply personal and exclusively yours. From private villas to tailored activities, every moment is crafted just for you, so you can focus on creating memories with the people who matter most.",
    img: "/whylookanywhere/3.png",
  },
  {
    title: "Something for every traveler",
    des: " At Unravel, we understand that no two travelers are the same. That’s why our carefully crafted categories ensure there’s a perfect experience for every kind of adventurer. Seamless Travel, On Autopilot",
    img: "/whylookanywhere/4.png",
  },
];

const Whylookanywhere = () => {
  const [curr, setCurr] = useState(0);
  const pannelRefs = useRef([]);
  console.log(curr, "curr");
  const handleOnClick = (index) => {
    if (index === curr) return;
    const foundIndex = curr === index;

    let pannel = pannelRefs.current[index];
    if (!foundIndex) {
      let prePannel = pannelRefs.current[curr];
      if (prePannel.style.maxHeight) {
        prePannel.style.maxHeight = null;
      } else {
        prePannel.style.maxHeight = prePannel.scrollHeight + "px";
      }

      setCurr(index);

      if (pannel.style.maxHeight) {
        pannel.style.maxHeight = null;
      } else {
        pannel.style.maxHeight = pannel.scrollHeight + "px";
      }
    } else {
      if (curr !== 0) {
        let prePannel = pannelRefs.current[0];
        if (prePannel.style.maxHeight) {
          prePannel.style.maxHeight = null;
        } else {
          prePannel.style.maxHeight = prePannel.scrollHeight + "px";
        }
      }

      setCurr(0);
      if (pannel.style.maxHeight) {
        pannel.style.maxHeight = null;
      } else {
        pannel.style.maxHeight = pannel.scrollHeight + "px";
      }
    }
  };

  useEffect(() => {
    let pannel = pannelRefs.current[0];
    pannel.style.maxHeight = pannel.scrollHeight + "px";
  }, []);

  return (
    <div className="flex">
      <div className="w-full md:w-1/2">
        <div className="md:w-[90%] flex flex-col items-center justify-between  h-full">
          <h1
            className="text-[50px] font-playfair md:mb-2 mb-8"
            style={{
              fontSize: "clamp(2.2rem, 3.6vw, 3.125rem)",

              lineHeight: "clamp(2rem, 3vw, 3rem)",
            }}
          >
            Why Choose <span className="text-rose-500"> Unravel? </span>
          </h1>

          <div className="space-y-6">
            {Data.map((element, index) => {
              return (
                <div
                  key={index.toString()}
                  className="flex flex-col rounded h-fit group"
                >
                  <div>
                    <div
                      className={`w-full h-[3px] ${
                        curr === index ? "bg-[#FF0042]" : "bg-[#908e8a]"
                      }`}
                    ></div>
                    <div
                      className="flex items-center gap-2 py-2 cursor-pointer accordion"
                      onClick={() => handleOnClick(index)}
                    >
                      <div
                        className={`font-gersy   items-center justify-center flex  ${
                          curr === index ? "text-[#221F20]" : "text-[#908e8a]"
                        }`}
                        style={{
                          fontSize: "clamp(1.2rem, 3vw, 2rem)",

                          lineHeight: "clamp(2rem, 3vw, 3rem)",
                        }}
                      >
                        {element.title}
                      </div>
                      <ArrowRight
                        className={`${
                          curr === index ? "text-[#221F20]" : "text-[#908e8a]"
                        } w-5 h-5 transition-transform transform group-hover:translate-x-1 translate-y-1`}
                      />
                    </div>
                  </div>

                  <div
                    ref={(el) => (pannelRefs.current[index] = el)}
                    className={`max-h-0 overflow-hidden duration-200 ease-out `}
                  >
                    <div
                      className="py-2 font-dmSans "
                      style={{
                        fontSize: "clamp(0.7rem, 3.5vw, 1.2rem)",

                        lineHeight: "clamp(1.7rem, 3.5vw, 1.2rem)",
                      }}
                    >
                      {element.des}
                    </div>
                  </div>

                  <div
                    className={`md:hidden aspect-[347/200] ${
                      curr === index ? "h-auto" : "h-0 border-0"
                    }  overflow-hidden border`}
                  >
                    <Image
                      src={Data[index].img}
                      alt="Luxury coastal destination with boats"
                      width={647}
                      height={597}
                      className="object-contain rounded-lg shadow-xl "
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="relative md:w-1/2 max-md:hidden overflow-hidden aspect-[647/600] max-w-[647px] border">
        <Image
          src={Data[curr].img}
          alt="Luxury coastal destination with boats "
          //   width={647}
          //   height={597}
          //   layout="responsive"
          fill
          className="object-cover rounded-lg shadow-xl "
        />
      </div>
    </div>
  );
};
export default Whylookanywhere;
