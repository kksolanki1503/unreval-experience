import React from "react";
import phone from "../../../public/static/img/phone.png";
import facebook from "../../../public/static/img/facebook2.png";
import email from "../../../public/static/img/email.png";
import Image from "next/image";

const ContactOption = () => {
  return (
    <div className="flex flex-wrap items-stretch justify-center gap-14 gap-y-4">
      <div className="flex bg-white w-[30%] flex-col items-center rounded-[23px] shadow-custom3 py-8 min-w-[300px]">
        <div>
          <Image
            className="md:size-[80px] size-[64px]"
            src={phone}
            alt="images"
          />
        </div>
        <h3 className="font-bold md:text-[23px] text-[18px] md:leading-[32px] leading-[26px] text-center">
          Call us free
        </h3>
        <h3 className="font-bold md:text-[13px] text-[10px] md:leading-[28px] leading-[22px] text-center underline">
          +91 63537 81266
        </h3>
        <h3 className="font-normal md:text-[15px] text-[12px] md:leading-[28px] leading-[22px] text-center">
          Or message us on Whatsapp
        </h3>
        <h3 className="font-bold md:text-[13px] text-[10px] md:leading-[28px] leading-[22px] text-center underline">
          +91 63537 81266
        </h3>
      </div>

      <div className="flex bg-white w-[30%] flex-col items-center rounded-[23px] shadow-custom3 py-8 min-w-[300px]">
        <div>
          <Image
            className="md:size-[80px] size-[64px]"
            src={facebook}
            alt="images"
          />
        </div>
        <h3 className="font-bold md:text-[23px] text-[18px] md:leading-[32px] leading-[26px] text-center">
          Ask us on Facebook
        </h3>
        <h3 className="font-normal md:text-[15px] text-[12px] md:leading-[28px] leading-[22px] text-center">
          Ask us on Facebook
        </h3>
        <h3 className="ffont-bold md:text-[13px] text-[10px] md:leading-[28px] leading-[22px] text-center underline">
          facebook.com/contiki
        </h3>
      </div>
      <div className="flex bg-white w-[30%] flex-col items-center rounded-[23px] shadow-custom3 py-8 min-w-[300px]">
        <div>
          <Image
            className="md:size-[80px] size-[64px]"
            src={email}
            alt="images"
          />
        </div>
        <h3 className="font-bold md:text-[23px] text-[18px] md:leading-[32px] leading-[26px] text-center">
          Email Us
        </h3>
        <h3 className="font-normal md:text-[15px] text-[12px] md:leading-[28px] leading-[22px] text-center">
          Instant Chat{" "}
        </h3>
        <h3 className="font-bold md:text-[13px] text-[10px] md:leading-[28px] leading-[22px] text-center underline">
          example@gmail.com
        </h3>
      </div>
    </div>
  );
};

export default ContactOption;
