import NewsLetter from "@/components/common/newslatter";
import PackageHeroSec from "@/components/packages/PackageHeroSec";
import ScrollingEffect from "@/components/packages/ScrollingEffect";

const AboutUs = () => {
  return (
    <div className="flex flex-col gap-10">
      <div className="px-[2.25vw] mt-[2.25vw] ">
        <PackageHeroSec />
      </div>
      <ScrollingEffect />
      <div style={{ paddingInline: "calc(2.25vw + 1rem)" }}>
        <NewsLetter />
      </div>
    </div>
  );
};
export default AboutUs;
