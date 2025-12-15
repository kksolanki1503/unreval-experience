"use client";
import axios from "@/axios/axios";
import React, { useState } from "react";

const Form = () => {
  const [contactInfo, setContactInfo] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const data = [
    {
      heading: "name",
      sub: "(requried)",
      nameValue: "name",
      placeholder: "Brad Pitt",
      type: "text",
    },
    {
      heading: "Dream destination",
      sub: "",
      nameValue: "dreamDestination",
      placeholder: "Destination",
      type: "text",
    },
    {
      heading: "phone number",
      sub: "(requried)",
      nameValue: "mobile",
      placeholder: "(000) 000-0000",
      type: "number",
    },
    {
      heading: "email",
      sub: "(requried)",
      nameValue: "email",
      placeholder: "your@email.com",
      type: "email",
    },
    {
      heading: "Travel goals ",
      sub: "(requried)",
      nameValue: "travelGoals",
      placeholder: "Message",
      type: "email",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      axios
        .post("/api/contactus/toUnresolve", contactInfo)
        .then((res) => console.log("Sent!", res.data))
        .catch((err) => console.log("Error:", err));
      setContactInfo({});
      setSubmitted(true);
    } catch (error) {
      console.log(error, "error");
    }
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactInfo((prev) => ({ ...prev, [name]: value }));
  };

  // console.log(contactInfo, "contactInfo");
  // console.log(contactInfo, "contactInfo");
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFDF9]  flex flex-col gap-4 md:gap-11"
    >
      <div className="flex flex-col flex-wrap justify-between gap-y-8 md:gap-y-4 sm:items-center sm:flex-row">
        {data.map((item, index) => (
          <div
            className="md:w-[45%] sm:w-[48%] flex flex-col gap-1 md:gap-4"
            key={index}
          >
            <h3 className="font-semibold text-lg md:text-[23px] leading-[23px] text-[#0A0119] capitalize">
              {item.heading}
              <sub className="italic font-normal text-[12px] md:text-[13px] leading-[13px]">
                {item.sub}
              </sub>
            </h3>
            {item.nameValue !== "travelGoals" ? (
              <input
                type={item.type}
                value={contactInfo[item.nameValue] || ""}
                name={item.nameValue}
                className={`bg-white  p-3 md:px-4 md:py-[18px] rounded-[7px] outline-none border`}
                placeholder={item.placeholder}
                onChange={handleChange}
              />
            ) : (
              <textarea
                type={item.type}
                value={contactInfo[item.nameValue] || ""}
                name={item.nameValue}
                className={`bg-white  p-3 md:px-4 md:py-[18px] rounded-[7px] outline-none border`}
                placeholder={item.placeholder}
                onChange={handleChange}
              />
            )}
          </div>
        ))}
      </div>
      {/* <div className="flex items-center gap-2">
        <div className="bg-[#FF0042] w-[20px] h-[20px]"></div>
        <h3 className="font-normal text-[15px] leading-[15px] text-[#333]">
          Subscribe to our newsletter
        </h3>
      </div> */}
      <button
        disabled={submitted}
        className="border-2 border-[#FF0042] rounded-[72px] md:px-12 px-6 md:py-3 py-2 font-semibold text-sm leading-[21px] text-center text-[#FF0042] cursor-pointer w-full sm:w-fit"
      >
        {submitted ? "Thankyou" : "Send"}
      </button>
    </form>
  );
};

export default Form;
