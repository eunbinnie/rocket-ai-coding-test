import { SAJU_ELEMENT } from '@/types/result.types';
import { cn } from '@/utils/cn';
import React from 'react';

interface IElementCellProps {
  item: SAJU_ELEMENT;
}

const ElementCell = ({ item }: IElementCellProps) => {
  const { id, ko, ch, element, color } = item;

  return (
    <td key={id} className="border-r-[0.5px] border-gray-500 last:border-none">
      <div
        className={cn(
          'mx-[5px] my-[6px] flex aspect-square flex-col justify-center rounded-xl p-2',
          color === 'white' ? 'text-black' : 'text-white',
          color === 'black' && 'bg-gray-800',
          color === 'white' && 'border border-black bg-gray-200',
          color === 'red' && 'bg-red-500',
          color === 'blue' && 'bg-teal-500',
        )}
      >
        <div className="text-[8px] leading-[1.2]">{ko}</div>
        <div className="text-2xl leading-none">{ch}</div>
        <div className="text-[8px] leading-[1.2]">{element}</div>
      </div>
    </td>
  );
};

export default ElementCell;
