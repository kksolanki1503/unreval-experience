import AboutHeroSec from "@/components/aboutusPage/AboutHeroSec";
import JourneySec from "@/components/aboutusPage/JourneySec";
import Whylookanywhere from "@/components/aboutusPage/whylookanywhere";
import Carousal from "@/components/common/carousal/Carousal";
import NewsLetter from "@/components/common/newslatter";
import Carousal2new from "@/components/homePage/Carousal2new/Carousal2new";

const AboutUs = () => {
  return (
    <div className="flex flex-col md:gap-[100px] gap-[60px]">
      <div className="px-[2.25vw] mt-[2.25vw] ">
        <AboutHeroSec />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <JourneySec />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Carousal />
      </div>
      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Whylookanywhere />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <Carousal2new />
      </div>

      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <NewsLetter />
      </div>
    </div>
  );
};
export default AboutUs;
