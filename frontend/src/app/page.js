import HeroSec from "@/components/homePage/HeroSec";
import PhotoGallery from "@/components/homePage/PhotoGallery";
import ReviewFromOurGuest from "@/components/homePage/ReviewFromOurGuest";
import ReviewFromOurGuestLtr from "@/components/homePage/ReviewFromOurGuestLtr";
import MovingText from "@/components/homePage/MovingText";
import Carousal from "@/components/common/carousal/Carousal";
import Carousal2new from "@/components/homePage/Carousal2new/Carousal2new";
import NewsLetter from "@/components/common/newslatter";
import Image from "next/image";
// import NewsletterSignup from "@/components/popup/RegisterPopup";

export default function Home() {
  return (
    <div className="flex flex-col ">
      <div className="px-[2.25vw] mt-[2.25vw] ">
        <HeroSec />
      </div>
      <div
        // className="px-[2.25vw] "
        style={{ paddingInline: "calc(2.25vw + 1rem)" }}
      >
        <PhotoGallery />
      </div>
      <MovingText />
      <div
        style={{ paddingInline: "calc(2.25vw + 1rem)" }}
        className="mt-[60px] md:mt-[100px]"
      >
        <Carousal title={"our experiences"} />
      </div>
      <div className="flex flex-col gap-[60px] md:gap-[100px] mt-[60px] md:mt-[100px]">
        <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
          <Carousal2new />
        </div>
        <div>
          <Image
            src={"/homepage/frame2.png"}
            width={10000}
            height={100}
            quality={100}
          />
        </div>

        <div className="flex flex-col">
          <ReviewFromOurGuest />
          <ReviewFromOurGuestLtr />
        </div>
        <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
          <NewsLetter />
        </div>
      </div>
    </div>
  );
}
