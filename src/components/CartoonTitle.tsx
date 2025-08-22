import React from 'react';
import Divider from '@/assets/icons/divider.svg';

interface ICartoonTitleProps {
  chapter: number;
  title: string;
}

const CartoonTitle = ({ chapter, title }: ICartoonTitleProps) => {
  return (
    <div className="absolute left-1/2 top-[10.78%] z-[1] grid w-full -translate-x-1/2 place-items-center gap-1 px-2 sm:gap-3">
      <span className="xs:text-xl text-[clamp(1px,4.25vw,20px)] text-white">
        제 {chapter}장
      </span>
      <div className="relative flex h-5 w-[41.9%] max-w-[157px] justify-center">
        <Divider />
      </div>
      <h1 className="xs:text-xl text-[clamp(1px,4.25vw,20px)] text-white">
        {title}
      </h1>
    </div>
  );
};

export default CartoonTitle;
