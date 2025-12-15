"use client";

import Image from "next/image";
import Logo from "../../../public/static/img/footerLogo.svg";
import Facebook from "../../../public/static/img/facebook.svg";
import Instgram from "../../../public/static/img/instagram.svg";
import Whatsapp from "../../../public/static/img/whatsapp.svg";
// import X from "../../../public/static/img/x.png";
// import Youtube from "../../../public/static/img/youtube.png";
import Link from "next/link";
import { useRouter } from "next/navigation";

const Footer = () => {
  const router = useRouter();

  const privacyAndtermsLink = [
    {
      name: "Privacy Policy",
      link: "/privacy-policy",
    },
    {
      name: "Terms and Conditions",
      link: "/terms&conditions",
    },
    {
      name: "Cancellation & Refund Policy",
      link: "/cancellation&refundpolicy",
    },
  ];
  return (
    <div className="md:pt-[100px] pt-[50px]">
      <div className="bg-[#121212] md:px-[57px] md:pt-11">
        <div className="bg-[#FF0042] border-b md:bg-transparent shadow-custom flex flex-col sm:flex-row gap-y-10 items-center justify-between md:px-0 md:py-9 sm:px-9 sm:py-7 px-9 py-7 border-[#FF0042]">
          <h3 className="lg:w-[50%] font-extrabold md:text-[24px] lg:text-[32px] md:leading-[30px] lg:leading-[40px] leading-5 tracking-[0.3px] text-[#FFFAE7] font-gersy">
            Whether you’re chasing adventures, planning last-minute escapes, or
            blending work and leisure, we’ve got you covered.
          </h3>
          <Link
            href={"#"}
            className="group bg-[#000] md:bg-[#FF0042] md:hover:bg-red-700 max-w-[330px] sm:max-w-full lg:px-9 lg:py-6 sm:px-4 sm:py-3 py-6 w-full sm:w-fit font-bold lg:text-[15px] text-[13px] md:leading-[16px] leading-3 text-center text-[#FFFAE7] rounded-[11px]  duration-300"
          >
            <h3 className="relative ">
              Find out more
              <span className="max-sm:hidden absolute left-0 bottom-0 h-[2px] w-0 bg-white transition-all duration-300 group-hover:w-full"></span>
            </h3>
          </Link>
        </div>
      </div>
      <div className="bg-[#121212] border border-[#00000033] px-[14px] pb-[12px] pt-16 md:px-[57px] md:pt-7 md:pb-11">
        <div className="flex flex-col items-start justify-between gap-3 mb-16 md:flex-row sm:gap-4 md:gap-0 sm:mb-24">
          {/* <div className="sm:w-[25%] w-[50%] relative flex flex-col gap-7">
            <Image src={Logo} alt="Logo" layout="responsive" />
            <div className="flex flex-wrap gap-3">
              <input
                type="text"
                placeholder="Enter your email"
                className="rounded-[7px] border border-[#FF0042] bg-inherit px-4 py-3 text-[15px] leading-[29px] text-[#FFF]"
              />
              <button className="rounded-[11px] bg-[#FF0042] px-[59px] py-4 font-medium text-[17px] leading-[18px] text-center text-[#FFF]">SUBMIT</button>
            </div>
          </div> */}
          <div className="font-medium flex-col md:flex-row text-base ml-3 md:ml-0 leading-[28px] tracking-[0.3px] flex md:gap-6 text-[#FFFFFF] md:justify-between w-full">
            <div className="flex flex-col order-1 gap-0 md:gap-7 md:order-none mt-14 md:mt-0">
              <h3 className="text-[#FF0042]">SOCIALS</h3>
              <div className="flex flex-wrap gap-5 mt-5 md:mt-0">
                <Image src={Facebook} alt="facebook" width={30} height={30} />
                <Image src={Instgram} alt="instagram" width={30} height={30} />
                <Image src={Whatsapp} alt="whatsapp" width={30} height={30} />
                {/* <Image src={X} alt="x" width={30} height={30} />
                <Image src={Youtube} alt="youtube" width={30} height={30} /> */}
              </div>
            </div>
            <div className="flex flex-col gap-5 md:gap-7">
              {/* <h3 className="text-[#FF0042]">QUICK LINKS</h3> */}
              <h3
                className="max-[645px]:text-[12px] cursor-pointer"
                onClick={() => router.push("/package")}
              >
                Unravel Exclusives
              </h3>
              <h3
                className="max-[645px]:text-[12px] cursor-pointer"
                onClick={() => router.push("/contactus")}
              >
                Our Concierge
              </h3>
              <h3
                className="max-[645px]:text-[12px] cursor-pointer"
                onClick={() => router.push("/aboutus")}
              >
                About Us
              </h3>
            </div>
            <div className="flex flex-col gap-5 md:gap-7">
              {/* <h3 className="text-[#121212] hidden md:block">.</h3> */}
              <Link href={"#subscription-modal"}>
                <h3
                  className="max-[645px]:text-[12px] mt-5 md:mt-0"
                  // onClick={() => router("/aboutus")}
                >
                  Get upgraded!
                </h3>
              </Link>

              <h3 className="max-[645px]:text-[12px]">
                Unravel For Corporates
              </h3>
            </div>
            <div className="flex flex-col gap-5 md:gap-7 mt-14 md:mt-0">
              <h3 className="text-[#FF0042] flex gap-2 items-center">
                Tell us your travel goals{" "}
                <Image
                  src={"/icons/global.png"}
                  width={20}
                  height={20}
                  className="max-[840px]:w-[16px] max-[840px]:h-[16px] w-5 h-5"
                />
              </h3>

              <Link href={"/contactus"}>
                <h3 className="max-[645px]:text-[12px]">
                  Travel@unravelexperiences.com
                </h3>
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-7 sm:gap-1 text-[15px] font-normal leading-[29px] text-[#FFFFFF]">
          <Image src={Logo} alt="Logo" />
          <div className="flex items-center justify-around">
            {privacyAndtermsLink.map((item, index) => (
              <h3
                key={index}
                className="max-[645px]:text-[12px] cursor-pointer text-[#717171] hover:text-[#FF0042] duration-300"
                onClick={() => router.push(item.link)}
              >
                {item.name}
              </h3>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-y-[1px] justify-between opacity-[48%]">
            <h3 className="w-full mt-3 text-center md:mt-5">
              © Unravel Experiences 2025
            </h3>
            {/* <div className="flex justify-between sm:justify-center sm:gap-7">
              <h3>Privacy Policy</h3>
              <h3>Terms and Conditions</h3>
            </div> */}
          </div>
        </div>

        {/* <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row sm:items-center justify-between font-medium text-base leading-[28px] tracking-[0.3px] text-[#FFF] ml-2">
          <div className="flex flex-col ml-1">
            <h3 className="max-[645px]:text-[12px]">
              Contact us to Book World Wide Tour Packages
            </h3>
            <h3 className="max-[645px]:text-[12px]">
              Email-unravel@gmail.com{" "}
            </h3>
            <h3 className="max-[645px]:text-[12px]">M - +91-7238858457</h3>
          </div>
          <div className="flex flex-col gap-2 sm:gap-6 md:w-[50%]">
            <h3>SOCIALS</h3>
            <div className="flex gap-5">
              <Image src={Facebook} alt="facebook" width={30} height={30} />
              <Image src={Instgram} alt="instagram" width={30} height={30} />
              <Image src={Whatsapp} alt="whatsapp" width={30} height={30} />
              <Image src={X} alt="x" width={30} height={30} />
              <Image src={Youtube} alt="youtube" width={30} height={30} />
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};
export default Footer;
