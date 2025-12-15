"use client";

// import Image from "next/image";
import { useState } from "react";

import { Home, Plane, Building } from "lucide-react";
function TravelCard({ index, data, isExpanded, onClick }) {
  // const Icon = data.icon;

  return (
    <div className="relative">
      {/* Day Badge */}
      <div className="absolute z-10 -top-6 md:top-4 md:-left-10 left-[50%] max-md:translate-x-[-50%]">
        <div className="flex items-center gap-2 md:px-[24px] px-[20px] py-[15px] md:py-[10px] bg-white rounded-[12px] shadow-md">
          <span className="font-bold text-red-500">Day {index + 1}</span>
          {/* <Icon className="w-4 h-4" /> */}
        </div>
      </div>

      <div
        className={`bg-white rounded-xl shadow-lg cursor-pointer transition-all duration-500 ease-in-out overflow-hidden ${
          isExpanded ? "h-[570px]" : "h-[150px]"
        }`}
        onClick={onClick}
      >
        <div className="relative h-full">
          <img
            src="https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80&w=1600"
            // alt={data.title}
            className="object-cover w-full h-full"
            crossOrigin="anonymous"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/60" />

          {/* Content */}
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-6">
            <div
              className={`transition-all duration-500 ease-in-out ${
                isExpanded
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <h2 className="mb-4 md:text-2xl text-[22px] font-bold text-white ">
                {data.title}
              </h2>
              <p className="md:mb-6 mb-2 leading-relaxed text-white/90 max-md:text-[14px]">
                {data.description}
              </p>

              <div className="space-y-2 md:space-y-4">
                <div>
                  <h3 className="mb-1 md:text-[14px] text-[11px] font-semibold text-red-400">
                    Highlights:
                  </h3>
                  {Array.isArray(data?.highlights) ? (
                    <>
                      <ul className="list-disc">
                        {data.highlights.map((item, index) => (
                          <li
                            key={index}
                            className="text-white/90 text-[14px] md:text list-none"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="text-white/90 max-md:text-[14px]">
                      {data.highlights}
                    </p>
                  )}
                </div>

                <div>
                  <h3 className="mb-1 md:text-[14px] text-[11px] font-semibold text-red-400">
                    Inclusions:
                  </h3>

                  {Array.isArray(data?.inclusions) ? (
                    <>
                      <ul className="list-disc">
                        {data.inclusions.map((item, index) => (
                          <li
                            key={index}
                            className="text-white/90 text-[14px] md:text list-none"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p className="text-white/90  max-md:text-[14px]">
                      {data.inclusions}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Title for collapsed state */}
            <h2
              className={`text-2xl font-bold text-white transition-all duration-500 ${
                isExpanded ? "opacity-0 hidden" : "opacity-100"
              }`}
            >
              {data.title}
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
const Data = [
  {
    day: 1,
    icon: Home,
    title: "Bali Beginnings – Sunset, Cocktails & Chill",
    des: "Canada's huge. That means you'll have some long coach journeys along the way. But it also means that you'll have plenty of time to sit back, relax, soak in the stunning scenery and spend time with your Contiki crew.",
    img: "https://images.unsplash.com/photo-1558005530-a7958896ec60?auto=format&fit=crop&q=80&w=1600",
    highlights:
      "VIP airport meet & greet, private transfer, sunset vibes at a beach club.",
    inclusions: "Arrival transfer to your hotel.",
  },
  {
    day: 2,
    icon: Plane,
    title: "Paradise Island Exploration",
    des: "Discover hidden beaches, ancient temples, and lush rice terraces. Our expert guides will take you off the beaten path to experience the real Bali that most tourists never see.",
    img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1600",
    highlights:
      "Temple visit, traditional dance performance, local cuisine tasting.",
    inclusions: "Breakfast, guided tour, traditional lunch.",
  },
  {
    day: 3,
    icon: Building,
    title: "Urban Adventure & City Lights",
    des: "Experience the vibrant city life with its modern attractions alongside historic landmarks. From rooftop bars to street food markets, immerse yourself in the urban culture.",
    img: "https://images.unsplash.com/photo-1514214246283-d427a95c5d2f?auto=format&fit=crop&q=80&w=1600",
    highlights: "Rooftop sunset dinner, night market tour, cultural show.",
    inclusions: "Breakfast, dinner, evening entertainment.",
  },
];

const Itinerary = ({ packageItineraryData, downloadMode }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);
  return (
    <div className="flex flex-col justify-between md:flex-row max-md:gap-16">
      <div
        className="relative  md:w-1/2 flex flex-col gap-[23px]"
        style={{ marginBottom: downloadMode ? "40px" : "" }}
      >
        <h2
          className="lowercase font-playfair"
          style={{
            fontSize: "clamp(2.1rem,4.5vw,4.2rem)",
            lineHeight: "clamp(2.1rem,4.5vw,4.2rem)",
          }}
        >
          Itinerary
        </h2>
        <p className="md:text-[18px] text-[16px] w-[80%]">
          Some of the best feelings we have ever had have been connected to
          surf. Add to that new friends, amazing scenery and local culture and
          you will know what we are all about. Feel good, have fun.
        </p>
      </div>
      <div className="w-full md:w-1/2">
        <div className="space-y-10 md:space-y-6">
          {packageItineraryData?.map((item, index) => (
            <TravelCard
              index={index}
              key={index}
              data={item}
              isExpanded={downloadMode || expandedIndex === index}
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default Itinerary;
