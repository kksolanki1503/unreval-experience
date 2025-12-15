"use client";
// import { roboto } from "@/app/layout";
import DatePicker from "@/components/booking/datePicker/DatePicker";
// import Form from "@/components/booking/form/Form";
import { Check, ArrowUp } from "lucide-react";
import Image from "next/image";
import { TravelerCounter } from "./TravelerCounter";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { useRouter } from "next/navigation";
import { useStore } from "@/context/Store";
import axios from "@/axios/axios";
import AppConstrains from "../../AppConstrains/AppConstrains";
const TITLES = ["Mr", "Mrs", "Ms", "Dr", "Prof"];

// const NATIONALITIES = [
//   "United States",
//   "United Kingdom",
//   "Canada",
//   "Australia",
//   "France",
//   "Germany",
//   "Japan",
//   "Other",
// ];
const BookingComponent = () => {
  const router = useRouter();
  const [travelers, setTravelers] = useState(1);
  const { bookingDetails } = useStore();
  const [formData, setFormData] = useState({
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    nationality: "",
    plantTree: "",
  });
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  // console.log(formData, "formData");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const url = `${AppConstrains.baseURL}api/forward`;

    const headers = {
      "Content-Type": "application/json",
    };

    const data = {
      id: "AG000003",
      key: "a26b6ad5b04d3666156d3ca409ef76494e22549f95ab31c84140727e5a4c5b78",
      customer: {
        name: formData.firstName + " " + formData.lastName,
        phoneNumber: formData.phoneNumber,
        emailID: formData.email,
      },
      data: {
        package: bookingDetails?.packageData?.package_heading,  
      },
    };
    try {
      // console.log("api called");
      const responst = await axios.post(url, data, { headers });
      console.log(responst, "response from server");
    } catch (error) {
      console.log(error, "error in booking submission");
    }

    // fetch(url, {
    //   method: "POST",
    //   headers: headers,
    //   body: JSON.stringify(data),
    // })
    //   .then((response) => {
    //     // Print the status code and response body
    //     console.log("Status:", response.status);
    //     return response.text(); // You can also use response.json() if it's a JSON response
    //   })
    //   .then((responseText) => {
    //     console.log("Response:", responseText);
    //   })
    //   .catch((error) => {
    //     console.error("Error:", error);
    //   });

    router.push(
      `/confirm?formData=${encodeURIComponent(
        JSON.stringify(formData)
      )}&headcounts=${travelers}&range=${encodeURIComponent(
        JSON.stringify(range)
      )}`
    );
  };

  // console.log(bookingDetails, "bookingDetails");
  return (
    <div>
      <div className="mx-[2.25vw] mt-[2.25vw] md:h-[400px] h-auto relative overflow-hidden rounded-2xl w-fit border">
        <Image
          src={"/booking/bookingbackground.jpg"}
          alt="image"
          layout="responsive"
          className="object-cover bg-center "
          width={500}
          height={400}
        />
      </div>
      <div className=""></div>

      <div className="flex md:px-[72px] px-[14px] py-[50px] gap-10 lg:flex-row flex-col">
        <div className={`lg:w-[70%] flex flex-col gap-[30px] `}>
          <div>
            <Image
              src={"/static/img/paymentLogo.png"}
              width={197}
              height={35}
              alt="unravel logo"
            />
          </div>
          <div className="md:w-[90%] ">
            <div
              className="w-full p-6 overflow-hidden transition-shadow duration-300 bg-white rounded-3xl "
              style={{
                boxShadow: "0px 3.568px 14.274px 0px rgba(255, 0, 0, 0.12)",
              }}
            >
              <div className="flex items-start justify-between gap-2 mb-8">
                <div>
                  <p className=" text-[16px] text-[#242239]">Starting at</p>
                  <p className="text-[16px] text-[#504E61]">per traveller</p>
                </div>
                <div className="flex items-start">
                  {/* <span className="mt-1 text-[16px] text-[#504E61]">$</span> */}
                  <span className="md:text-[30px] text-[18px] font-bold text-[#242239]">
                    {bookingDetails?.packageData?.package_mrp
                      ? `₹ ${bookingDetails?.packageData?.package_mrp} /- per person`
                      : "On request basis only"}
                  </span>
                  {/* <span className="mt-4  text-[16px] ml-1 text-[#504E61]">
                    USD
                  </span> */}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="mb-6 text-[18px] font-normal text-black font-gersy">
                  Your Package
                </h2>
                <div className="flex flex-wrap gap-4 py-5 md:max-w-[90%]">
                  <div className="flex items-center gap-1 ">
                    {/* {<FmdGoodRoundedIcon className="size-4" />} */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="25"
                      viewBox="0 0 196 196"
                      fill="none"
                      className="translate-y-1"
                    >
                      <g clip-path="url(#clip0_1750_874)">
                        <path
                          d="M169.812 3.74512C170.373 3.56424 170.984 3.58758 171.534 3.81543L192.874 12.6514C193.535 12.9249 194.047 13.4689 194.28 14.1445C194.514 14.8201 194.447 15.5634 194.097 16.1865L181.847 37.9756C181.572 38.4637 181.141 38.8453 180.624 39.0596L137.184 57.0488L112.54 113.295C112.306 113.83 111.892 114.266 111.369 114.527L78.7021 130.861C77.8118 131.306 76.7417 131.181 75.9785 130.542C75.2154 129.903 74.9046 128.872 75.1865 127.917L90.6367 75.5898L41.7236 94.2109C40.8527 94.5425 39.8693 94.3623 39.1729 93.7432L2.42285 61.0771C1.7558 60.4842 1.45547 59.5803 1.63477 58.7061C1.81421 57.8318 2.44639 57.1193 3.29297 56.8369L27.793 48.6699L28.0029 48.6104C28.4961 48.4925 29.0155 48.5267 29.4912 48.7119L49.4912 56.5029L169.573 3.83594L169.812 3.74512Z"
                          stroke="black"
                          stroke-width="5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M169.812 3.74512C170.373 3.56424 170.984 3.58758 171.534 3.81543L192.874 12.6514C193.535 12.9249 194.047 13.4689 194.28 14.1445C194.514 14.8201 194.447 15.5634 194.097 16.1865L181.847 37.9756C181.572 38.4637 181.141 38.8453 180.624 39.0596L137.184 57.0488L112.54 113.295C112.306 113.83 111.892 114.266 111.369 114.527L78.7021 130.861C77.8118 131.306 76.7417 131.181 75.9785 130.542C75.2154 129.903 74.9046 128.872 75.1865 127.917L90.6367 75.5898L41.7236 94.2109C40.8527 94.5425 39.8693 94.3623 39.1729 93.7432L2.42285 61.0771C1.7558 60.4842 1.45547 59.5803 1.63477 58.7061C1.81421 57.8318 2.44639 57.1193 3.29297 56.8369L27.793 48.6699L28.0029 48.6104C28.4961 48.4925 29.0155 48.5267 29.4912 48.7119L49.4912 56.5029L169.573 3.83594L169.812 3.74512Z"
                          stroke="black"
                          stroke-opacity="0.2"
                          stroke-width="5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <mask
                          id="path-2-outside-1_1750_874"
                          maskUnits="userSpaceOnUse"
                          x="42.0488"
                          y="15.4165"
                          width="82"
                          height="32"
                          fill="black"
                        >
                          <rect
                            fill="white"
                            x="42.0488"
                            y="15.4165"
                            width="82"
                            height="32"
                          />
                          <path d="M118.964 28.7628L71.5488 20.4165L47.0488 28.5832L89.4992 41.6825" />
                        </mask>
                        <path
                          d="M118.098 33.6871C120.817 34.1659 123.41 32.3492 123.889 29.6296C124.368 26.91 122.551 24.3173 119.831 23.8385L118.098 33.6871ZM71.5488 20.4165L72.4156 15.4922C71.5973 15.3482 70.756 15.4103 69.9677 15.6731L71.5488 20.4165ZM47.0488 28.5832L45.4677 23.8398C43.4064 24.5269 42.0248 26.4666 42.0491 28.6393C42.0735 30.812 43.4983 32.7202 45.5745 33.3609L47.0488 28.5832ZM88.0249 46.4602C90.6635 47.2744 93.4626 45.7955 94.2769 43.1568C95.0911 40.5182 93.6121 37.719 90.9735 36.9048L88.0249 46.4602ZM118.964 28.7628L119.831 23.8385L72.4156 15.4922L71.5488 20.4165L70.682 25.3408L118.098 33.6871L118.964 28.7628ZM71.5488 20.4165L69.9677 15.6731L45.4677 23.8398L47.0488 28.5832L48.63 33.3266L73.13 25.1599L71.5488 20.4165ZM47.0488 28.5832L45.5745 33.3609L88.0249 46.4602L89.4992 41.6825L90.9735 36.9048L48.5231 23.8055L47.0488 28.5832Z"
                          fill="black"
                          mask="url(#path-2-outside-1_1750_874)"
                        />
                        <path
                          d="M118.098 33.6871C120.817 34.1659 123.41 32.3492 123.889 29.6296C124.368 26.91 122.551 24.3173 119.831 23.8385L118.098 33.6871ZM71.5488 20.4165L72.4156 15.4922C71.5973 15.3482 70.756 15.4103 69.9677 15.6731L71.5488 20.4165ZM47.0488 28.5832L45.4677 23.8398C43.4064 24.5269 42.0248 26.4666 42.0491 28.6393C42.0735 30.812 43.4983 32.7202 45.5745 33.3609L47.0488 28.5832ZM88.0249 46.4602C90.6635 47.2744 93.4626 45.7955 94.2769 43.1568C95.0911 40.5182 93.6121 37.719 90.9735 36.9048L88.0249 46.4602ZM118.964 28.7628L119.831 23.8385L72.4156 15.4922L71.5488 20.4165L70.682 25.3408L118.098 33.6871L118.964 28.7628ZM71.5488 20.4165L69.9677 15.6731L45.4677 23.8398L47.0488 28.5832L48.63 33.3266L73.13 25.1599L71.5488 20.4165ZM47.0488 28.5832L45.5745 33.3609L88.0249 46.4602L89.4992 41.6825L90.9735 36.9048L48.5231 23.8055L47.0488 28.5832Z"
                          fill="black"
                          fill-opacity="0.2"
                          mask="url(#path-2-outside-1_1750_874)"
                        />
                      </g>
                    </svg>

                    <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                      Start:
                      {bookingDetails?.packageData?.package_start_location}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* <div className="">
                  {<AssistantPhotoRoundedIcon className="size-4" />}
                </div> */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="25"
                      viewBox="0 0 196 196"
                      fill="none"
                      className="rotate-[60deg] translate-y-1"
                    >
                      <g clip-path="url(#clip0_1750_874)">
                        <path
                          d="M169.812 3.74512C170.373 3.56424 170.984 3.58758 171.534 3.81543L192.874 12.6514C193.535 12.9249 194.047 13.4689 194.28 14.1445C194.514 14.8201 194.447 15.5634 194.097 16.1865L181.847 37.9756C181.572 38.4637 181.141 38.8453 180.624 39.0596L137.184 57.0488L112.54 113.295C112.306 113.83 111.892 114.266 111.369 114.527L78.7021 130.861C77.8118 131.306 76.7417 131.181 75.9785 130.542C75.2154 129.903 74.9046 128.872 75.1865 127.917L90.6367 75.5898L41.7236 94.2109C40.8527 94.5425 39.8693 94.3623 39.1729 93.7432L2.42285 61.0771C1.7558 60.4842 1.45547 59.5803 1.63477 58.7061C1.81421 57.8318 2.44639 57.1193 3.29297 56.8369L27.793 48.6699L28.0029 48.6104C28.4961 48.4925 29.0155 48.5267 29.4912 48.7119L49.4912 56.5029L169.573 3.83594L169.812 3.74512Z"
                          stroke="black"
                          stroke-width="5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M169.812 3.74512C170.373 3.56424 170.984 3.58758 171.534 3.81543L192.874 12.6514C193.535 12.9249 194.047 13.4689 194.28 14.1445C194.514 14.8201 194.447 15.5634 194.097 16.1865L181.847 37.9756C181.572 38.4637 181.141 38.8453 180.624 39.0596L137.184 57.0488L112.54 113.295C112.306 113.83 111.892 114.266 111.369 114.527L78.7021 130.861C77.8118 131.306 76.7417 131.181 75.9785 130.542C75.2154 129.903 74.9046 128.872 75.1865 127.917L90.6367 75.5898L41.7236 94.2109C40.8527 94.5425 39.8693 94.3623 39.1729 93.7432L2.42285 61.0771C1.7558 60.4842 1.45547 59.5803 1.63477 58.7061C1.81421 57.8318 2.44639 57.1193 3.29297 56.8369L27.793 48.6699L28.0029 48.6104C28.4961 48.4925 29.0155 48.5267 29.4912 48.7119L49.4912 56.5029L169.573 3.83594L169.812 3.74512Z"
                          stroke="black"
                          stroke-opacity="0.2"
                          stroke-width="5"
                          stroke-miterlimit="10"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <mask
                          id="path-2-outside-1_1750_874"
                          maskUnits="userSpaceOnUse"
                          x="42.0488"
                          y="15.4165"
                          width="82"
                          height="32"
                          fill="black"
                        >
                          <rect
                            fill="white"
                            x="42.0488"
                            y="15.4165"
                            width="82"
                            height="32"
                          />
                          <path d="M118.964 28.7628L71.5488 20.4165L47.0488 28.5832L89.4992 41.6825" />
                        </mask>
                        <path
                          d="M118.098 33.6871C120.817 34.1659 123.41 32.3492 123.889 29.6296C124.368 26.91 122.551 24.3173 119.831 23.8385L118.098 33.6871ZM71.5488 20.4165L72.4156 15.4922C71.5973 15.3482 70.756 15.4103 69.9677 15.6731L71.5488 20.4165ZM47.0488 28.5832L45.4677 23.8398C43.4064 24.5269 42.0248 26.4666 42.0491 28.6393C42.0735 30.812 43.4983 32.7202 45.5745 33.3609L47.0488 28.5832ZM88.0249 46.4602C90.6635 47.2744 93.4626 45.7955 94.2769 43.1568C95.0911 40.5182 93.6121 37.719 90.9735 36.9048L88.0249 46.4602ZM118.964 28.7628L119.831 23.8385L72.4156 15.4922L71.5488 20.4165L70.682 25.3408L118.098 33.6871L118.964 28.7628ZM71.5488 20.4165L69.9677 15.6731L45.4677 23.8398L47.0488 28.5832L48.63 33.3266L73.13 25.1599L71.5488 20.4165ZM47.0488 28.5832L45.5745 33.3609L88.0249 46.4602L89.4992 41.6825L90.9735 36.9048L48.5231 23.8055L47.0488 28.5832Z"
                          fill="black"
                          mask="url(#path-2-outside-1_1750_874)"
                        />
                        <path
                          d="M118.098 33.6871C120.817 34.1659 123.41 32.3492 123.889 29.6296C124.368 26.91 122.551 24.3173 119.831 23.8385L118.098 33.6871ZM71.5488 20.4165L72.4156 15.4922C71.5973 15.3482 70.756 15.4103 69.9677 15.6731L71.5488 20.4165ZM47.0488 28.5832L45.4677 23.8398C43.4064 24.5269 42.0248 26.4666 42.0491 28.6393C42.0735 30.812 43.4983 32.7202 45.5745 33.3609L47.0488 28.5832ZM88.0249 46.4602C90.6635 47.2744 93.4626 45.7955 94.2769 43.1568C95.0911 40.5182 93.6121 37.719 90.9735 36.9048L88.0249 46.4602ZM118.964 28.7628L119.831 23.8385L72.4156 15.4922L71.5488 20.4165L70.682 25.3408L118.098 33.6871L118.964 28.7628ZM71.5488 20.4165L69.9677 15.6731L45.4677 23.8398L47.0488 28.5832L48.63 33.3266L73.13 25.1599L71.5488 20.4165ZM47.0488 28.5832L45.5745 33.3609L88.0249 46.4602L89.4992 41.6825L90.9735 36.9048L48.5231 23.8055L47.0488 28.5832Z"
                          fill="black"
                          fill-opacity="0.2"
                          mask="url(#path-2-outside-1_1750_874)"
                        />
                      </g>
                    </svg>
                    <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                      End:{bookingDetails?.packageData?.package_end_location}
                    </div>
                  </div>

                  {bookingDetails?.packageData?.package_coach && (
                    <div className="flex items-center gap-1">
                      {/* <div className="">
                    {<DirectionsBusFilledRoundedIcon className="size-4" />}
                  </div> */}
                      <Image
                        src={"/cmspackage/premiumTransfer.png"}
                        alt="coach"
                        width={25}
                        height={25}
                        className="size-5"
                      />
                      <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                        {bookingDetails?.packageData?.package_coach}
                      </div>
                    </div>
                  )}

                  {bookingDetails?.packageData?.package_special_stay && (
                    <div className="flex items-center gap-1">
                      {/* <div className="">
                    {<CottageRoundedIcon className="size-4" />}
                  </div> */}
                      <Image
                        src={"/cmspackage/nightsin.png"}
                        alt="coach"
                        width={25}
                        height={25}
                        className="scale-[2] size-5"
                      />
                      <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                        {bookingDetails?.packageData?.package_special_stay}
                      </div>
                    </div>
                  )}

                  {bookingDetails?.packageData?.package_total_nights && (
                    <div className="flex items-center gap-1">
                      {/* <div className="">
                    {<ApartmentRoundedIcon className="size-4" />}
                  </div> */}
                      <Image
                        src={"/cmspackage/nightsin.png"}
                        alt="coach"
                        width={25}
                        height={25}
                        className="scale-[2] size-5"
                      />
                      <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                        {bookingDetails?.packageData?.package_total_nights}
                      </div>
                    </div>
                  )}

                  {bookingDetails?.packageData?.package_stay && (
                    <div className="flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="17"
                        height="17"
                        viewBox="0 0 133 119"
                        fill="none"
                      >
                        <path
                          d="M100.752 0H31.3769L0 41.835L66.0644 118.062L132.129 41.835L100.752 0ZM116.939 37H91.7531L74.4093 9.25H96.1269L116.939 37ZM39.7116 46.25L57.072 93.5638L16.0682 46.25H39.7116ZM49.5629 46.25H82.5664L66.0598 91.2106L49.5629 46.25ZM51.2857 37L66.0644 13.351L80.8445 37H51.2857ZM92.4181 46.25H116.061L75.0494 93.5702L92.4181 46.25ZM36.0019 9.25H57.7195L40.3758 37H15.1894L36.0019 9.25Z"
                          fill="black"
                        />
                      </svg>
                      <div className="2xl:text-[15px] md:text-[13px] text-[11px]">
                        {bookingDetails?.packageData?.package_stay}
                      </div>
                    </div>
                  )}
                </div>
                {/* <ul className="space-y-4 text-[14px]">
                  {[
                    "Jobs for local guides",
                    "Money for local hosts and accommodations",
                    "Empowering communities through Planeterra",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="mt-1">
                        <Check className="w-5 h-5 text-rose-500" />
                      </div>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul> */}
              </div>
            </div>
          </div>

          <div className="w-full max-w-[812px] h-[1px] bg-[#D9D9D9]"></div>

          <div className="w-full p-6 rounded-lg ">
            <TravelerCounter count={travelers} onCountChange={setTravelers} />
          </div>

          <div className="w-full max-w-2xl p-6 rounded-xl ">
            <h1 className="mb-6  font-normal text-black font-gersy text-[20px] leading-[24px]">
              Tell us about yourself captain!
            </h1>

            <form className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="relative">
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Title
                    <span className="ml-1 text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className="block w-full rounded-lg border border-gray-300   px-4 py-2.5 pr-8 text-gray-900 focus:border-blue-500 focus:ring-blue-500 appearance-none bg-transparent outline-none"
                    >
                      <option value="">--</option>
                      {TITLES.map((title) => (
                        <option key={title} value={title}>
                          {title}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none right-2 top-1/2" />
                  </div>
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    First name
                    <span className="ml-1 text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-blue-500 bg-transparent outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-1 text-sm font-medium text-gray-700">
                    Last name
                    <span className="ml-1 text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-blue-500 bg-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Email
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-blue-500 bg-transparent outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Phone Number
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-blue-500 bg-transparent outline-none"
                />
              </div>

              <div>
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Nationality
                  <span className="ml-1 text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nationality"
                  value={formData.nationality}
                  onChange={handleChange}
                  className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:border-blue-500 focus:ring-blue-500 bg-transparent outline-none"
                />
                {/* <div className="relative">
                  <select
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    className="block w-full rounded-lg border border-gray-300 bg-transparent outline-none px-4 py-2.5 pr-8 text-gray-900 focus:border-blue-500 focus:ring-blue-500 appearance-none"
                  >
                    <option value="">Select nationality</option>
                    {NATIONALITIES.map((nationality) => (
                      <option key={nationality} value={nationality}>
                        {nationality}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute w-5 h-5 text-gray-400 -translate-y-1/2 pointer-events-none right-2 top-1/2" />
                </div> */}
              </div>

              <div className="flex gap-2">
                <label className="block mb-1 text-sm font-medium text-gray-700">
                  Can we plant a tree on your behalf?
                  {/* <span className="ml-1 text-red-500">*</span> */}
                </label>
                {
                  <>
                    <div
                      className={`tree-container  ${
                        formData.plantTree ? "grow" : ""
                      }`}
                    >
                      <div className="trunk"></div>
                      <div className="branches">
                        <div className="branch branch-1"></div>
                        <div className="branch branch-2"></div>
                        <div className="branch branch-3"></div>
                      </div>
                    </div>
                  </>
                }
              </div>

              <div className="flex gap-2">
                <div
                  className={`rounded-lg border border-gray-300 bg-transparent outline-none px-8 py-2.5  text-gray-900 focus:border-blue-500 focus:ring-blue-500 appearance-none cursor-pointer  hover:shadow-lg duration-150 ${
                    formData.plantTree ? "!bg-green-500" : "hover:bg-black/10"
                  }`}
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, ["plantTree"]: true }));
                  }}
                >
                  Yes
                </div>
                <div
                  className="rounded-lg border border-gray-300 bg-transparent outline-none px-8 py-2.5  text-gray-900 focus:border-blue-500 focus:ring-blue-500 appearance-none text-center cursor-pointer hover:bg-black/10 hover:shadow-lg duration-150"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, ["plantTree"]: false }));
                  }}
                >
                  No
                </div>
              </div>
            </form>
          </div>
          <div className="block lg:hidden">
            {/* <Form /> */}
            <DatePicker setRange={setRange} range={range} />
          </div>
          <div className="flex items-center  gap-4 flex-wrap text-[#504e61e6] md:px-6 px-2">
            <button
              onClick={handleSubmit}
              className="font-bold text-[14px] text-center md:px-[40px] px-[25px] md:py-[14px] py-[8px] rounded-[12px] bg-[#FF0042] border border-[#00000026] w-fit text-[#FFFFFF] md:leading-[24px] leading-[18px hover:shadow-lg duration-150 hover:bg-[#cc0035]"
              name=""
            >
              Reserve my experience!
            </button>
            <div className="text-[14px]">
              Not ready to commit? No problem.
              <p>Click to reserve your trip for 48 hours, free of charge.</p>
            </div>
          </div>
        </div>
        <div className="w-[30%] lg:block hidden">
          {/* <Form /> */}
          <DatePicker setRange={setRange} range={range} />
        </div>
      </div>
    </div>
  );
};
export default BookingComponent;
