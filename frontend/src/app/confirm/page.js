"use client";
import ConfirmtHeroSec from "@/components/confirmPage/ConfirmPage";
import React, { Suspense } from "react";

const Confirm = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        {" "}
        {/* ✅ Suspense Wrapper */}
        <ConfirmtHeroSec />
      </Suspense>
    </div>
  );
};

export default Confirm;
