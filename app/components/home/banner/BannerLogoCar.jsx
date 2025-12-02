"use client";
import React from "react";
import Image from "next/image";


const BannerLogoCar = () => {
  return (
    <div className="flex bg-neutral p-9 rounded-3xl items-center gap-33 px-25 mb-5 mt-5">
      <Image src="/toyota_logo.svg" alt="" width={70} height={70} />
      <Image src="/ford_logo.svg" alt="" width={70} height={70} />
      <Image src="/mercedes_logo.svg" alt="" width={70} height={70} />
      <Image src="/jeep_logo.svg" alt="" width={70} height={70} />
      <Image src="/bmw_logo.svg" alt="" width={70} height={70} />
      <Image src="/huandei_logo.svg" alt="" width={70} height={70} />
       
    </div>
  );
};

export default BannerLogoCar;
