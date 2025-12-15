import Image from "next/image";
// import { useEffect, useRef } from "react";

const CarousalCard = ({
  // isHovered,
  index,
  hoveredIndex,
  // title,
  subTitle,
  description,
  prize,
  img,
}) => {
  // const videoRef = useRef(null);
  // useEffect(() => {
  //   if (videoRef.current) {
  //     if (isHovered) {
  //       videoRef.current.play();
  //     } else {
  //       videoRef.current.pause();
  //     }
  //   }
  // }, [isHovered]);

  const isDimmed = hoveredIndex !== null && hoveredIndex !== index;

  return (
    <div
      className={`relative rounded-[15px] flex items-end   aspect-[0.8/1]   duration-200 cursor-pointer   hover:scale-105 filter`}
      style={{
        // backgroundImage: "url(/homepage/1.jpg)",
        // backgroundRepeat: "no-repeat",
        // backgroundSize: "cover",
        background: `linear-gradient(0deg, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.20) 100%), url(/homepage/1.jpg) lightgray 50% / cover no-repeat`,
        // filter: "brightness(50%)",
      }}
    >
      {/* <video
        ref={videoRef}
        className="absolute top-0 left-0 object-cover w-full h-full rounded-lg -z-10"
        src={"/static/img/video.mp4"}
        muted
        loop
        playsInline
      ></video> */}

      <div
        className="flex flex-col justify-between w-full h-full p-5 text-white rounded-lg bg-gradient-to-t from-black via-transparent to-transparent"
        style={{ padding: "clamp(.9rem,1.5vw,2rem)" }}
      >
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-center gap-2 pt-4">
            <div>
              <Image
                className=""
                alt="image"
                src={"/homepage/heading1.svg"}
                width={1}
                height={1}
                layout="responsive"
              />
            </div>
            <div>
              <Image
                alt="image"
                src={"/homepage/heading2.svg"}
                width={1}
                height={1}
                layout="responsive"
              />
            </div>

            {/* <h2 className="mb-1 text-[18px] md:text-2xl font-bold text-center">
            {title}
          </h2> */}
          </div>
          <h4 className="mb-3 text-[15px] md:text-sm text-center">
            {subTitle}
          </h4>
        </div>

        <div>
          <p
            className="mb-5 font-thin leading-relaxed"
            style={{ fontSize: "clamp(.6rem , 1.5vw, 1rem)" }}
          >
            {description}
          </p>
          <div className="flex items-center justify-between">
            <span
              className="font-bold "
              style={{ fontSize: "clamp(1rem , 10vw, 2rem)" }}
            >
              {prize}
            </span>
            <button
              className=" py-[8px] md:py-[12px] lg:py-[13px] font-[600] text-black transition duration-300 bg-white rounded-lg hover:bg-gray-200  "
              style={{
                fontSize: "clamp(.6rem , 1.5vw, 1rem)",
                paddingInline: "clamp(.4rem , 1.5vw, 1.2rem)",
              }}
            >
              Explore More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CarousalCard;
