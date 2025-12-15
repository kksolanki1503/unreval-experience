"use client";
import { useIntersectionObserver } from "@/components/Hooks/useInteractionObserver";
import EmblaCarousel from "./EmblaCarousel";
import "./embla.css";
import Image from "next/image";
const ReviewFromOurGuest = () => {
  // const [ref, isVisible] = useIntersectionObserver({
  //   threshold: 0.2,
  // });
  return (
    <div>
      <div
        className="mx-auto text-center text-gray-900 font-playfair text-[38px] my-[20px] sm:my-[32px] flex w-fit items-center gap-4 "
        style={{
          fontSize: "clamp(2.1rem,4.5vw,4.7rem)",
          lineHeight: "clamp(2.1rem,4.5vw,4.7rem)",
        }}
      >
        <span className="text-[#FF0042] italic">love </span> from
        {/* <Image
          src={"/icons/letter.png"}
          width={40}
          height={40}
          className="max-[840px]:w-[60px] max-[840px]:h-[60px] md:w-16 md:h-16 !w-10 !h-10"
        /> */}
      </div>

      <EmblaCarousel />
    </div>
  );
};
export default ReviewFromOurGuest;
