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
        <h1 className="text-[clamp(1px,4.267vw,16px)]">{name}님의 사주</h1>
        <p className="mt-[clamp(1px,3.2vw,12px)] text-[clamp(2px,5.333vw,20px)] font-bold">
          {birth}
        </p>
      </div>

      {/* 아이콘 포지셔닝 */}
      <div className="absolute left-0 top-[clamp(4px,12vw,45px)] w-[clamp(2px,14.933vw,56px)]">
        <LeftIcon />
      </div>
      <div className="absolute right-0 top-[clamp(4px,6.933vw,26px)] w-[clamp(2px,14.933vw,56px)]">
        <RightIcon />
      </div>
    </>
  );
};

export default ResultTitle;
