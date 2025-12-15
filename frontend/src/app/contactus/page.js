import ContactHeroSec from "@/components/contactusPage/ContactusHerosec";
import ContactOption from "@/components/contactusPage/ContactOption";
import Form from "@/components/contactusPage/Form";
import React from "react";

const ContactUs = () => {
  return (
    <div className="flex flex-col md:gap-[100px] gap-[60px] ">
      <div className="px-[2.25vw] mt-[2.25vw] ">
        <ContactHeroSec />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Form />
      </div>
      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <ContactOption />
      </div>
    </div>
  );
};

export default ContactUs;
