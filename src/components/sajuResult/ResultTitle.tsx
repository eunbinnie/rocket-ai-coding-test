import React from 'react';
import LeftIcon from '@/assets/icons/result-deco-left.svg';
import RightIcon from '@/assets/icons/result-deco-right.svg';

interface IResultTitleProps {
  name: string;
  birth: string;
}

const ResultTitle = ({ name, birth }: IResultTitleProps) => {
  return (
    <>
      {/* 사주 결과 타이틀 */}
      <div className="grid text-center text-gray-600">
        <h1 className="text-[clamp(1px,4.25vw,16px)]">{name}님의 사주</h1>
        <p className="mt-[2.9%] text-[clamp(1px,4.25vw,20px)] font-bold">
          {birth}
        </p>
      </div>

      {/* 아이콘 포지셔닝 */}
      <div className="absolute left-0 top-[45px] flex h-[38px] w-14 items-center justify-center">
        <LeftIcon />
      </div>
      <div className="absolute right-0 top-[26px] flex h-[38px] w-14 items-center justify-center">
        <RightIcon />
      </div>
    </>
  );
};

export default ResultTitle;
