import React from "react";

const Title = ({ title, subTitle, align }) => {
  return (
    <div
      className={`${align === "left" && "md:items-start md:text-left"} flex flex-col justify-center items-center text-center`}
    >
      <h1 className="font-semibold text-3xl md:text-[40px]">{title}</h1>
        <p className="text-sm md:text-base text-gray-500/90 mt-2 max-w-156">{subTitle}</p>
    </div>
  );
};

export default Title;
