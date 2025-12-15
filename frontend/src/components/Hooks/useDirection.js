import { useEffect, useState } from "react";

export const useDirection = () => {
  const [direction, setDirection] = useState("top");
  let currentYscroll = 0;
  useEffect(() => {
    const handleScroll = () => {
      //   console.log(window.scrollY, "scrollY");
      if (window.scrollY === 0) setDirection("top");
      else if (window.scrollY > currentYscroll) setDirection("down");
      else if (window.scrollY < currentYscroll) setDirection("up");
      currentYscroll = window.scrollY;
    };

    // Add the scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup the scroll event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return direction;
};
