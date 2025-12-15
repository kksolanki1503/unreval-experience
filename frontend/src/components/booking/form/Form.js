"use client";
import React, { useState } from "react";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    postalCode: "",
  });
  //   console.log(formData, "formData");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-md px-8 pt-6 pb-8 mb-4 bg-white rounded"
    >
      <div className="mb-4">
        <label className="block mb-2 font-bold text-gray-700" htmlFor="name">
          Name{" "}
          <span className="text-[#0A0119] font-inter text-[13px] italic font-normal leading-[13.01px]">
            (Required)
          </span>
        </label>
        <input
          className="w-full px-3 py-2 leading-tight text-gray-700 rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          id="name"
          type="text"
          name="name"
          placeholder="Brad Pitt"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2 font-bold text-gray-700" htmlFor="email">
          Email{" "}
          <span className="text-[#0A0119] font-inter text-[13px] italic font-normal leading-[13.01px]">
            (Required)
          </span>
        </label>
        <input
          className="w-full px-3 py-2 leading-tight text-gray-700 rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          id="email"
          type="email"
          name="email"
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2 font-bold text-gray-700" htmlFor="phone">
          Phone{" "}
          <span className="text-[#0A0119] font-inter text-[13px] italic font-normal leading-[13.01px]">
            (Required)
          </span>
        </label>
        <input
          className="w-full px-3 py-2 leading-tight text-gray-700 rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          id="phone"
          type="tel"
          name="phone"
          placeholder="91-"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>
      <div className="mb-4">
        <label className="block mb-2 font-bold text-gray-700" htmlFor="address">
          Address
        </label>
        <textarea
          className="w-full px-3 py-2 leading-tight text-gray-700 rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          id="address"
          name="address"
          placeholder="--"
          value={formData.address}
          onChange={handleChange}
        ></textarea>
      </div>
      <div className="mb-4">
        <label
          className="block mb-2 font-bold text-gray-700"
          htmlFor="postalCode"
        >
          Postal Code
        </label>
        <input
          className="w-full px-3 py-2 leading-tight text-gray-700 rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          id="postalCode"
          type="text"
          name="postalCode"
          placeholder="302017"
          value={formData.postalCode}
          onChange={handleChange}
        />
      </div>
      <div className="flex items-center justify-between">
        <button
          className=" text-center font-inter text-[22px]  leading-[16px]  font-bold text-white bg-red-600 rounded hover:bg-red-700 focus:outline-none focus:shadow-outline px-[48px] py-[15px] mt-4"
          type="submit"
        >
          Submit
        </button>
      </div>
    </form>
  );
};
export default Form;
