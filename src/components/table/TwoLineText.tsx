import React from 'react';

interface ITwoLineTextProps {
  ch: string;
  ko: string;
}

const TwoLineText = ({ ch, ko }: ITwoLineTextProps) => {
  return (
    <div className="flex flex-col justify-center">
      <span className="text-[clamp(3px,4vw,15px)] leading-[1.4]">{ch}</span>
      <span className="text-[clamp(2px,2.667vw,10px)] font-bold">({ko})</span>
    </div>
  );
};

export default TwoLineText;
