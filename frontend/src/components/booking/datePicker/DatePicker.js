"use client";

import React, { useState } from "react";
import { DateRangePicker } from "react-date-range";
import "react-date-range/dist/styles.css"; // Main style
import "react-date-range/dist/theme/default.css";

const DatePicker = ({ setRange, range }) => {
  // console.log(range, setRange, "range and setRange");
  // const [range, setRange] = useState([
  //   {
  //     startDate: new Date(),
  //     endDate: new Date(),
  //     key: "selection",
  //   },
  // ]);

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone; // Get user's time zone
  const currentTime = new Date().toLocaleTimeString([], { timeStyle: "short" }); // Get current time in HH:MM format

  //   console.log(range, "range");
  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "0 0",
        // fontFamily: "Arial, sans-serif",
      }}
    >
      <h3
        style={{
          textAlign: "start",
          fontWeight: "700",
          color: "#1A1A1A",
          fontSize: "21px",
          lineHeight: "150%",
          paddingLeft: "10px",
        }}
        className=""
      >
        Pick your dates:
      </h3>

      <div>
        <DateRangePicker
          ranges={range}
          onChange={(item) => setRange([item.selection])}
          showDateDisplay={true}
          rangeColors={["rgba(255, 0, 66, 0.08)"]}
          staticRanges={[]} // Removes preset ranges
          inputRanges={[]} // Removes input fields
        />
      </div>

      <div>
        <p style={{ margin: "0" }}>
          <strong
            style={{
              marginTop: "20px",
              textAlign: "start",
              fontSize: "18px",
              color: "#1A1A1A",
              fontWeight: "700",
              lineHeight: "150%",
              paddingLeft: "10px",
            }}
          >
            Time zone
          </strong>
          <div
            style={{
              color: "#1A1A1A",
              textAlign: "start",
              fontFamily: "Inter",
              fontSize: "16px",
              fontStyle: "normal",
              fontWeight: "400",
              lineHeight: "150%",
              paddingLeft: "10px",
            }}
          >
            {timeZone} ({currentTime})
          </div>
        </p>
      </div>

      {/* <div style={{ marginTop: "50px" }}>
        <button
          className="flex items-center justify-center px-[20px]  md:py-[10px] py-[8px] md:text-[14px] text-[10px]"
          style={{
            color: "#1A1A1A",
            border: "1px solid #1A1A1A",
            borderRadius: "25px",
            // padding: "10px 20px",
            // fontSize: "14px",
            cursor: "pointer",
            fontWeight: "400",
            fontSize: "19px",
            lineHeight: "150%",
          }}
          onClick={() => alert("Troubleshooting clicked")}
        >
          Troubleshooting
        </button>
      </div> */}
    </div>
  );
};
export default DatePicker;
