import { Rating } from "@mui/material";
import Image from "next/image";

const Card = ({ data }) => {
  return (
    <div
      className="rounded-[12.5px] min-w-[200px] md:min-w-[333.33px] border border-[#DBDBDB] p-6 flex flex-col gap-4"
      style={{ boxShadow: "0px 4px 54.3px 0px #0000000D" }}
    >
      <Rating
        name="read-only"
        sx={{
          "& .MuiRating-iconFilled": {
            color: "#ff0048",
          },
        }}
        value={data?.rating}
        readOnly
      />
      {/* <Image src={"/homepage/Symbol.png"} width={100} height={10} alt="img" /> */}
      <div className="font-light text-[10px] md:text-[15.63px] leading-[15px] md:leading-[25px]">
        {data?.description}
      </div>
      <div className="flex flex-col pl-8">
        <div className="font-bold text-[10px] md:text-[16.67px] md:leading-[20px] leading-[15px]">
          {data?.name}
        </div>
        <div className="font-light text-[8px] md:text-[14.18px] leading-[15px] md:leading-[22.5px]">
          {data?.designation}
        </div>
      </div>
    </div>
  );
};
export default Card;
