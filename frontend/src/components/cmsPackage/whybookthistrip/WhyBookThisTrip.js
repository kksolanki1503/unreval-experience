import { element } from "prop-types";
import { forwardRef } from "react";

const Card = ({ title, des }) => {
  return (
    <>
      <div
        className="rounded-[12px]  bg-white px-[40px] py-[26px] md:px-[50px] md:py-[30px] max-w-[430px]  text-center flex flex-col gap-2"
        style={{ border: "1px solid rgba(255, 0, 66, 0.26)" }}
      >
        <h2 className="font-gersy md:text-[35px] text-[31px] leading-[30px]">
          {title}
        </h2>
        <p className="font-dmSans text-[14px] md:text-[18px]">{des}</p>
      </div>
    </>
  );
};

const jsonData = [
  {
    title: "Tailored Fun",
    des: " The perfect mix of relaxation and adrenaline to keep everyone happy and balanced.",
  },
  {
    title: "Premium Comfort",
    des: " Stay in handpicked accommodations with top-notch services.",
  },
  {
    title: "Exclusively Yours",
    des: " Every activity and on-ground experience is crafted to be entirely private, ensuring undivided attention and exclusivity for your group or family.",
  },
  {
    title: "All the Icons",
    des: " From Bali’s Tanah Lot to Komodo’s Pink Beach, tick off bucket-list spots.",
  },
  {
    title: "Seamless Logistics",
    des: " Transfers, guides, and meals - all taken care of so you don’t have to.",
  },
];

const WhyBookThisTrip = ({ whyBookThisTrip, downloadMode }) => {
  return (
    <div>
      <div
        className="mx-auto text-center  text-[#FF0042]  font-playfair text-[38px] my-[20px] sm:my-[32px]"
        style={{
          fontSize: "clamp(2.1rem,4.5vw,4.7rem)",
          lineHeight: "clamp(2.1rem,4.5vw,4.7rem)",
          marginBottom: downloadMode ? "40px" : "",
        }}
      >
        <span className="text-gray-900 ">why book this</span> trippp
      </div>

      <div className="flex flex-wrap justify-center gap-6">
        {whyBookThisTrip?.map((element, index) => {
          return <Card key={index} title={element.title} des={element.des} />;
        })}
      </div>
    </div>
  );
};
export default WhyBookThisTrip;
