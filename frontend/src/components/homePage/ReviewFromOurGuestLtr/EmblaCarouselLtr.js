import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import Image from "next/image";
import Card from "../cards/card";
const cardData = [
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
  ,
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
  ,
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
  ,
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
  {
    id: 1,
    description:
      "Adopting through PAWS was the best decision! They helped us find the perfect pet for our family.",
    name: "Alex Johnson",
    designation: "CEO, E-CommerceCo",
    rating: 5,
  },
];
const EmblaCarouselLtr = () => {
  const emblaOptions = { loop: true, direction: "rtl" };
  const [emblaRef, emblaApi] = useEmblaCarousel(emblaOptions, [
    AutoScroll({ playOnInit: true, stopOnInteraction: false, startDelay: 0 }),
  ]);

  return (
    <div className="embla_ltr">
      <div className="embla_ltr__viewport" ref={emblaRef}>
        <div className="embla_ltr__container">
          {cardData?.map((data, index) => (
            <div className="embla_ltr__slide" key={index}>
              <div className="embla_ltr__slide__number">
                <div>
                  <Card data={data} />
                </div>
              </div>
            </div>
          ))}

          <div className="embla_ltr__slide__number embla_ltr__slide">
            <div className="w-[330px] md:w-[400px] h-[20px] flex justify-center items-center">
              <Image
                className=""
                src={"/homepage/carousal.png"}
                layout="responsive"
                width={300}
                height={100}
                alt="carousal"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmblaCarouselLtr;
