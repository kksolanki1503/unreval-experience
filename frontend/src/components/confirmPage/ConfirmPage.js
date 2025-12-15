"use client";
import React, { useEffect, useState } from "react";
// import styles from "./confirm.module.css";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { format, parseISO } from "date-fns";
import { useStore } from "@/context/Store";

const formatRange = (range) => {
  const start = parseISO(range.startDate);
  const end = parseISO(range.endDate);
  const formattedDateStart = format(start, "EEEE, MMMM dd, yyyy");
  const formattedDateEnd = format(end, "EEEE, MMMM dd, yyyy");

  return ` ${formattedDateStart} - ${formattedDateEnd}`;
};

const ContHeroSec = () => {
  const router = useRouter();
  const { bookingDetails } = useStore();
  const searchParams = useSearchParams();
  const formData = JSON.parse(searchParams.get("formData") || "{}");
  const headcounts = searchParams.get("headcounts");
  const range = JSON.parse(
    decodeURIComponent(searchParams.get("range") || "{}")
  )[0];

  // console.log(formData, headcounts, range, "data comming");
  const [pageData, setPageData] = useState([
    { image: "/icons/hand.png", text: "Khatchadour Israelyan" },
    {
      image: "/icons/plane.png",
      text: "19:00 - 19:45, Monday, August 19, 2024",
    },
    { image: "/icons/location.png", text: "Asia/Yerevan" },
    {
      image: "/static/img/Frame4.png",
      text: "5 pax",
    },
  ]);
  useEffect(() => {
    if (Object.keys(formData).length > 0) {
      // console.log("inside of the useEffect");

      setPageData([
        {
          image: "/confirm/title.png",
          text: bookingDetails?.packageData?.package_heading || "Package Name",
        },
        {
          image: "/confirm/name.png",
          text: formData?.firstName + " " + formData?.lastName,
        },
        {
          image: "/confirm/date.png",
          text: formatRange(range),
          // text: "19:00 - 19:45, Monday, August 19, 2024",
        },
        { image: "/confirm/nationality.png", text: formData?.nationality },
        {
          image: "/confirm/pax.png",
          text: headcounts + " " + "pax",
        },
      ]);
    }
  }, [formData.name]);

  return (
    <div className="">
      <div className="mx-[2.25vw] mt-[2.25vw] md:h-[400px] h-auto relative overflow-hidden rounded-2xl border">
        <Image
          src={"/booking/bookingbackground.jpg"}
          alt="image"
          layout="responsive"
          className="object-cover bg-bottom "
          width={500}
          height={400}
        />
      </div>
      <div className="flex items-center justify-center">
        <div
          className="bg-[#FFF] w-fit rounded-[16.8px] flex flex-col   border-[0.7px] border-[#1A1A1A1A] md:w-full max-[840px]:max-w-[700px] max-w-[804px] self-center px-4 py-[34px] md:p-[42px] mt-20  p-6 overflow-hidden transition-shadow duration-300 "
          style={{
            boxShadow: "0px 3.568px 14.274px 0px rgba(255, 0, 0, 0.12)",
          }}
        >
          <div className="flex gap-8 md:gap-10">
            <div className="flex flex-col gap-[24px] md:gap-[30px] md:w-[30%] justify-between items-center pb-8 border-b md:border-b-0 md:pb-0 md:pr-10 md:border-r border-[#0000002B]">
              <div className="flex flex-col gap-4 mt-3 md:gap-5">
                <div>
                  <Image
                    src={"/static/img/confirmLogo.png"}
                    width={197}
                    height={35}
                    className="max-[840px]:w-[162px] max-[840px]:h-[28px] w-[197px] h-[35px]"
                  />
                </div>
                <div>
                  <Image
                    src={"/static/img/confirm/airoplane.gif"}
                    width={201}
                    height={150}
                    className="max-[840px]:w-[165px] max-[840px]:h-[123px] w-[201px] h-[150px]"
                  />
                </div>
              </div>
              <button
                onClick={() => router.push("/contactus")}
                className="bg-[#FF0042] max-w-[303px] md:max-w-full w-full rounded-[8px] text-[#FFF] py-3 border-[0.81px] border-[#00000026] font-gersy font-normal max-[840px]:leading-[10px] text-xs leading-[13px]"
              >
                Need more help?
              </button>
            </div>
            <div className="md:w-[70%] flex flex-col gap-[15px]">
              <div className="flex flex-col gap-2">
                <div className="flex max-[840px]:gap-[9px] gap-3 items-center">
                  <Image
                    src={"/static/img/check_circle.png"}
                    width={24}
                    height={24}
                    className="max-[840px]:w-[18px] max-[840px]:h-[18px] w-6 h-6"
                  />
                  <h3 className="font-bold max-[840px]:text-[15px] text-[20px] max-[840px]:leading-[23px] leading-[30px] text-[#1A1A1A]">
                    Your trip is officially booked!
                  </h3>
                </div>
                <h3 className="font-normal max-[840px]:text-[10px] text-[14px] max-[840px]:leading-[16px] leading-[21px] text-[#737373]">
                  Get ready to make memories that last a lifetime.
                  <p>A confirmation email sent to your inbox.</p>
                </h3>
              </div>
              <div className="py-4 max-[840px]:py-[13px] flex flex-col gap-2.5">
                <h3 className="font-bold max-[840px]:text-sm text-[18px] max-[840px]:leading-[22px] leading-[27px] text-[#1A1A1A]">
                  Your trip Details
                </h3>
                {pageData.map((data, index) => (
                  <div className="flex items-center gap-2" key={index}>
                    <Image
                      src={data.image}
                      width={50}
                      height={50}
                      className="max-[840px]:w-[30px] max-[840px]:h-[30px] w--[50px] h-[50px"
                    />
                    <h3 className="font-bold max-[840px]:text-[13px] text-base max-[840px]:leading-[19px] leading-6 text-[#1A1A1A99]">
                      {data.text}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <ul className="py-2 mt-10 space-y-4 ">
            <li className="flex gap-2 ">
              <Image
                src={"/static/img/check_circle.png"}
                width={20}
                height={20}
                className="w-4 h-4 mt-1"
              />
              Your itinerary is on its way! Expect an email soon with all the
              details, including your itinerary, accommodation, and activities.
            </li>

            <li className="flex gap-2">
              <Image
                src={"/static/img/check_circle.png"}
                width={20}
                height={20}
                className="w-4 h-4 mt-1"
              />
              Stay in touch! Our travel concierge will connect with you shortly
              to ensure everything is in place for your journey.
            </li>
            <li className="flex gap-2">
              <Image
                src={"/static/img/check_circle.png"}
                width={20}
                height={20}
                className="w-4 h-4 mt-1"
              />
              Countdown to adventure! Start packing, and don’t forget to share
              your excitement with your travel crew! Need help figuring out what
              to bring? Check out our [Trip FAQs] for packing tips, travel
              advice, and all the details to make your journey seamless.
            </li>
            <li className="flex gap-2">
              <Image
                src={"/static/img/check_circle.png"}
                width={20}
                height={20}
                className="w-4 h-4 mt-1"
              />
              Can’t wait for the fun to begin? Tag us @UnravelExperiences on
              Instagram and share your pre-trip excitement! We love seeing your
              journey come to life.
            </li>
            <li className="flex gap-2">
              <Image
                src={"/static/img/check_circle.png"}
                width={20}
                height={20}
                className="w-4 h-4 mt-1"
              />
              From all of us at Unravel, thank you for choosing us. Let’s make
              this your most unforgettable trip yet!
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ContHeroSec;
