"use client";
import Image from "next/image";

import React, { useState } from "react";
import Link from "next/link";
// import TemporaryDrawer from "./Drawer";
import { usePathname } from "next/navigation";
import { useDirection } from "@/components/Hooks/useDirection";
import WhiteLogo from "../../../public/navbar/whitelogo.svg";
import BlackLogo from "../../../public/navbar/blacklogo.svg";
import HandBuger from "../../../public/navbar/handbuger.svg";
import Sidebar from "../common/sidebar/Sidebar";

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  const direction = useDirection();

  const router = usePathname();

  const specialRoutes = ["/cmspackage"];

  const isMatchingPath = specialRoutes.includes(router);
  // console.log(isMatchingPath, "isMatchingPath");

  // const toggleDrawer = (newOpen) => () => {
  //   setOpen(newOpen);
  // };
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative flex items-center justify-center ">
      <div
        className={` ${
          direction !== "top" ? "" : isMatchingPath ? "" : "mt-[3vw]"
        } py-[1.25rem]  flex fixed  justify-between gap-2  items-center  text-white  font-medium text-sm sm:text-lg leading-[18px]  !z-[99999] duration-500 
          ${
            direction !== "top"
              ? " bg-[#FFFCF2] !text-[#000] fixed py-[18px] w-full transition-all "
              : isMatchingPath
              ? " bg-[#FFFCF2] !text-[#000] fixed py-[18px] w-full transition-all"
              : "bg-transparent text-[#FFFAE7] transition-all"
          }
           ${direction === "down" ? "-top-20" : "top-0"} `}
        style={{
          paddingInline: "min(2rem, 3vw)",
          width: direction !== "top" ? "100%" : "calc(100% - 4.5vw)",
          // width: "100%",
        }}
      >
        <div
          className="items-center hidden gap-[2.5vw] text-lg  customBreackPoint950:flex"
          // style={{ fontSize: "min(1.1rem  , 2vw)" }}
        >
          <Link href={"/contactus"} className="group">
            <h3 className="relative font-medium uppercase transition-all duration-300 cursor-pointer underline-offset-8 hover:-translate-y-2">
              Our Concierge
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-0 ${
                  direction !== "top"
                    ? "bg-black"
                    : isMatchingPath
                    ? "bg-black"
                    : "bg-white"
                } transition-all duration-300 group-hover:w-full`}
              ></span>
            </h3>
          </Link>

          <Link href={"/aboutus"} className="group">
            <h3 className="font-medium uppercase duration-300 cursor-pointer hover:-translate-y-2">
              About Us
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-0 ${
                  direction !== "top"
                    ? "bg-black"
                    : isMatchingPath
                    ? "bg-black"
                    : "bg-white"
                }  transition-all duration-300 group-hover:w-full `}
              ></span>
            </h3>
          </Link>
        </div>
        <Link
          href={"/"}
          className="absolute duration-300 transform cursor-pointer customBreackPoint950:-translate-x-1/2 customBreackPoint950:left-1/2 max-customBreackPoint950:left-5"
        >
          {direction !== "top" ? (
            <Image
              src={BlackLogo}
              className="customBreackPoint950:w-[200px] unravelLogoImg"
              width={197}
              alt="unravel logo"
            />
          ) : !isMatchingPath ? (
            <Image
              className="customBreackPoint950:w-[200px] unravelLogoImg"
              src={WhiteLogo}
              width={197}
              alt="unravel logo"
            />
          ) : (
            <Image
              src={BlackLogo}
              className="customBreackPoint950:w-[200px] unravelLogoImg"
              width={197}
              alt="unravel logo"
            />
          )}
        </Link>

        <div
          className="customBreackPoint950:flex hidden
         gap-[2.5vw] items-center text-lg "
        >
          <Link href={"/package"} className="group">
            <h3 className="font-medium uppercase duration-300 cursor-pointer hover:-translate-y-2">
              exclusives
              <span
                className={`absolute left-0 bottom-0 h-[2px] w-0 ${
                  direction !== "top"
                    ? "bg-black"
                    : isMatchingPath
                    ? "bg-black"
                    : "bg-white"
                }  transition-all duration-300 group-hover:w-full `}
              ></span>
            </h3>
          </Link>
          <div className="flex gap-1">
            <Link href={"#subscription-modal"} scroll className="group">
              <h3 className="font-medium uppercase duration-300 cursor-pointer hover:-translate-y-2">
                Subscribe
                <span
                  className={`absolute left-0 bottom-0 h-[2px] w-0 ${
                    direction !== "top"
                      ? "bg-black"
                      : isMatchingPath
                      ? "bg-black"
                      : "bg-white"
                  }  transition-all duration-300 group-hover:w-full `}
                ></span>
              </h3>
            </Link>
          </div>
        </div>

        <Image
          className={`block customBreackPoint950:hidden transition-all duration-500  cursor-pointer ml-auto   ${
            direction !== "top" ? "invert" : isMatchingPath ? "invert" : ""
          }`}
          onClick={() => setIsSidebarOpen(true)}
          src={HandBuger}
          width={20}
          height={20}
          alt="menu icon"
        />
      </div>

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => {
          setIsSidebarOpen(false);
        }}
      />
      {/* <TemporaryDrawer
        open={open}
        setOpen={setOpen}
        toggleDrawer={toggleDrawer}
      /> */}
    </div>
  );
};
export default Navbar;
