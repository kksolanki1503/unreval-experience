import { useEffect, useRef, useState } from "react";

const Accordion = ({ tab, tripFaq }) => {
  console.log(tripFaq, "tripFaq");
  const AccordianData = [
    tripFaq,
    [
      {
        title: "How do I book a trip with Unravel?",
        description: ` Booking a trip with Unravel is super easy! Just visit our website, browse through the experiences that catch your eye, and follow the steps to book. Simply click on “Reserve my trip” and our team will reach out to you on your mail and guide you through the entire process. If you need any further help, please contact us at travel@unravelexperiences.com

 Our Cancelation policy 

We understand plans can change. That’s why we offer free cancellation up to 30 days before your departure date. Post the 30 day mark, our cancellation policy depends on the itinerary you choose, and we’ll always make sure you’re clear on the details before booking. If you need to cancel, reach out to us, and we’ll guide you through the process.`,
      },
      {
        title: "How do I purchase travel insurance?",
        description:
          " Travel insurance is an optional add-on you can include while booking your trip. Kindly reach out to us at travel@unravelexperiences.com while booking the trip and we’ll accommodate your requests. If you’re unsure, we’re happy to walk you through it and make sure you’re covered for peace of mind.  ",
      },
      {
        title: "Are flights included in my trip?",
        description:
          " Flights are not included in any of our packages unless specifically mentioned. But don’t worry, we’ll gladly help you find the best options for your destination.",
      },
      {
        title: "Are all experiences inclusive of accommodation? ",
        description:
          "Most of our experiences include accommodation, but it depends on the category and itinerary you pick. The details will be clearly outlined for every trip.",
      },
      {
        title: "Can I customize my trip?",
        description:
          "While we don’t offer full customizations just yet, we do offer minor alterations—which can absolutely be discussed while planning and finalizing your trip with our team. Our itineraries are thoughtfully curated to deliver unforgettable experiences, and we’re confident you’ll find something you love! If you still don’t see your dream trip, drop us a note at travel@unravelexperiences.com—we’d be happy to explore something just for you.",
      },
      {
        title: "Does Unravel cater to group travel or corporate trips?",
        description:
          " Yes, we do! Whether it’s a family reunion, a friends’ getaway, or a corporate retreat, we’ll create a seamless experience for your group. However, Unravel does not cater to grouped trips where solo travelers are brought together to explore a destination. We focus exclusively on private experiences—every detail, from transfers to activities and everything in between, is tailored just for you and your group.",
      },
      {
        title: "How do airport transfers work?",
        description:
          "Private transfers are included, so you can skip the stress and start enjoying your trip as soon as you land. Our driver will be tracking your flight in real time to ensure a smooth pickup—just look for a personalized name board upon arrival. Need any help? We’re just a message away!",
      },
    ],
  ];
  const [currArr, setCurrArr] = useState([]);
  const [curr, setCurr] = useState([]);
  const pannelRefs = useRef([]);

  const handleOnClick = (index) => {
    const foundIndex = curr.indexOf(index);

    let pannel = pannelRefs.current[index];
    if (foundIndex === -1) {
      setCurr([...curr, index]);

      if (pannel.style.maxHeight) {
        pannel.style.maxHeight = null;
      } else {
        pannel.style.maxHeight = pannel.scrollHeight + "px";
      }
    } else {
      setCurr(curr.filter((_, i) => i !== foundIndex));
      if (pannel.style.maxHeight) {
        pannel.style.maxHeight = null;
      } else {
        pannel.style.maxHeight = pannel.scrollHeight + "px";
      }
    }
  };

  useEffect(() => {
    setCurrArr(AccordianData[tab]);
  }, [tab, tripFaq]);

  return (
    <div className="flex flex-col gap-4 p-2">
      {currArr.map((data, index) => {
        return (
          <div
            key={index}
            className="flex flex-col border rounded-[20px] border-[#FF0042] h-fit py-[10px] md:py-[27px] md:px-[23px] px-[13px]"
          >
            <div
              className=" text-[15px] md:text-[24px] font-bold leading-[27px]  pt-2 bg-[#fffcf2] cursor-pointer accordion flex justify-between "
              onClick={() => handleOnClick(index)}
            >
              <div className="">{data.title}</div>
              <div
                className={`lg:size-[40px] md:size-[30px] size-[23px] select-none flex justify-center items-center
                  }`}
              >
                <div className={``}>
                  <div
                    className={`lg:size-[40px] md:size-[30px] size-[23px] flex items-center justify-center rounded-full cursor-pointer transition-all duration-500 ease-in-out ${
                      curr.includes(index) ? "bg-[#FF0042]" : "bg-black"
                    }`}
                  >
                    <div
                      className={`absolute text-white md:text-3xl text-base font-bold transition-transform duration-500 ease-in-out ${
                        curr.includes(index)
                          ? "opacity-100 scale-100 rotate-0"
                          : "opacity-0 scale-50 rotate-180"
                      }`}
                    >
                      +
                    </div>
                    <div
                      className={`absolute text-white  text-base  md:text-3xl font-bold transition-transform duration-500 ease-in-out ${
                        curr.includes(index)
                          ? "opacity-0 scale-50 -rotate-180"
                          : "opacity-100 scale-100 rotate-0"
                      }`}
                    >
                      −
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={(el) => (pannelRefs.current[index] = el)}
              className={`max-h-0 overflow-hidden duration-200 ease-out `}
            >
              <div className="py-2 text-[12px] md:text-[17.438px] font-normal text-black">
                {data.description}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default Accordion;
