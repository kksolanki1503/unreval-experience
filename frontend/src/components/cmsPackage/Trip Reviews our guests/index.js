"use client";
import EmblaCarouselLtr from "./EmblaCarouselLtr";
import "./emblaltr.css";
const TripReviewsOurGuests = () => {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2
          className=" font-[400] uppercase text-center mx-auto text-gray-900 max-w-[400px] font-gersy md:mb-8  mb-4"
          style={{
            fontSize: "clamp(1.5rem,4.5vw,3.2rem)",
            lineHeight: "clamp(1.5rem,4.5vw,3.2rem)",
          }}
        >
          Trip Reviews our guests
        </h2>
      </div>
      <EmblaCarouselLtr />
    </div>
  );
};
export default TripReviewsOurGuests;
