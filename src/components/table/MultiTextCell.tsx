import { TEXT_CELL_DATA_LIST } from '@/types/result.types';
import React from 'react';
import TwoLineText from './TwoLineText';

interface IMultiTextCellProps {
  item: TEXT_CELL_DATA_LIST;
}

const MultiTextCell = ({ item }: IMultiTextCellProps) => {
  return (
    <div className="flex flex-col justify-center gap-[clamp(1px,1.6vw,6px)]">
      {item.map((item) => (
        <TwoLineText key={item.id} ch={item.ch} ko={item.ko} />
      ))}
    </div>
  );
};

export default MultiTextCell;
