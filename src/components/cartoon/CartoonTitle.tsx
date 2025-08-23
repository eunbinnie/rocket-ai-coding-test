import React from 'react';
import Divider from '@/assets/icons/divider.svg';
import { cn } from '@/utils/cn';

interface ICartoonTitleProps {
  chapter: number;
  title: string;
}

const CartoonTitle = ({ chapter, title }: ICartoonTitleProps) => {
  return (
    <div
      className={cn(
        'top-[clamp(10px,22.4vw,84px)] gap-[clamp(2px,3.2vw,12px)] px-[clamp(2px,2.67vw,10px)]',
        'absolute left-1/2 z-[1] grid w-full -translate-x-1/2 place-items-center',
      )}
    >
      <span className="text-[clamp(1px,4.25vw,20px)] text-white">
        제 {chapter}장
      </span>
      <div className="relative flex aspect-[157/20] w-[clamp(20px,41.87vw,157px)] max-w-[157px]">
        <Divider />
      </div>
      <h1 className="text-[clamp(1px,4.25vw,20px)] text-white">{title}</h1>
    </div>
  );
};

export default CartoonTitle;
