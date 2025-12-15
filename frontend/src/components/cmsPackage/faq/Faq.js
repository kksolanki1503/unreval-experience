"use client";

import { useState } from "react";
import Accordion from "../Accordian/accordion";

const Faq = ({ tripFaq }) => {
  const [curr, setCurr] = useState(0);
  return (
    <div className="flex flex-col lg:flex-row bg-[#fffcf2] gap-5 ">
      <div className="flex flex-col gap-2 sm:w-[50%] items-stretch  text-center h-fit lg:sticky lg:top-[90px]">
        {["Trip faq", "general  faq"].map((data, index) => {
          return (
            <div
              onClick={() => setCurr(index)}
              className={`${
                curr === index
                  ? "bg-[#FF0042] text-white"
                  : " bg-[#FFFDF9] text-black"
              } cursor-pointer py-[15px]   md:py-[30px]   rounded-[18px] text-[20px] md:text-[28px] font-[900] uppercase text-nowrap 
             
                `}
              key={index}
            >
              {data}
            </div>
          );
        })}
      </div>
      <div className="w-full ">
        <Accordion tripFaq={tripFaq} tab={curr} />
      </div>
    </div>
  );
};
export default Faq;
