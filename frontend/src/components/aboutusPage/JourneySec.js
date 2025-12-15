import React from "react";
import aero from "../../../public/static/img/Vector.svg";
import journey1 from "../../../public/static/img/journey1.png";
import journey2 from "../../../public/static/img/journey2.png";
import Image from "next/image";

const JourneySec = () => {
  return (
    <div className="flex flex-col items-center justify-between gap-10 lg:flex-row ">
      <div className="flex flex-col w-full gap-4 md:gap-10 ">
        {/* <div className="flex flex-wrap gap-2">
          <h3 className="font-black text-[32px] sm:text-[38px] leading-[44px]">
            Your Journey Begins with Unravel
          </h3>
          <Image src={aero} alt="aeroplane" layout="" width={33} height={32} />
        </div> */}
        <div
          className="flex flex-col font-gersy"
          style={{
            fontSize: "clamp(1.5rem, 2.5vw, 2.5rem)",
            // marginBottom: "max(.75rem , .75vw)",
            lineHeight: "clamp(1.7rem, 3vw, 3rem)",
          }}
        >
          <h3 className="font-black uppercase">Tried, tested and </h3>
          <div className="flex items-center gap-2">
            <h3 className="font-black uppercase">perfected</h3>
            <Image src={aero} alt="aeroplane" width={33} height={32} />
          </div>
        </div>
        <h3 className="font-normal text-[15px] md:text-[19px] md:leading-[28px] font-dmSans">
          At Unravel, we don’t just design experiences — we live them. Behind
          every itinerary, there’s a team of passionate explorers who have
          traveled, tested, and fine tuned each journey we offer. We’ve hiked
          the trails, dined at the hidden gems, and soaked in the breathtaking
          views to ensure every experience meets our exacting standards.
        </h3>
      </div>

      <div className="flex flex-col w-full mx-auto md:flex-row gap-7">
        <div className="md:w-[50%] lg:w-full aspect-[369/223] overflow-hidden  lg:aspect-[164/319]   rounded-[15px]">
          <Image
            src={journey1}
            alt="journey 1"
            layout="responsive"
            className="object-cover lg:h-auto"
          />
        </div>
        <div className=" relative md:w-[50%] lg:w-full aspect-[369/223] overflow-hidden b lg:aspect-[164/319]  rounded-[15px]">
          <Image
            src={journey2}
            alt="journey 2"
            layout="fill"
            // className="object-cover object-center"
            // objectFit="cover" // Ensures the image covers the container dimensions
            // objectPosition="center" // Centers the image
          />
        </div>
      </div>
    </div>
  );
};

export default JourneySec;
