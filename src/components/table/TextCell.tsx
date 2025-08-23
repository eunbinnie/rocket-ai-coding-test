import { TEXT_CELL_DATA } from '@/types/result.types';
import React from 'react';
import TwoLineText from './TwoLineText';

interface ITextCellProps {
  item: TEXT_CELL_DATA;
}

const TextCell = ({ item }: ITextCellProps) => {
  const { id, ch, ko } = item;

  return (
    <td key={id} className="border-r-[0.5px] border-gray-500 last:border-none">
      <TwoLineText ch={ch} ko={ko} />
    </td>
  );
};

export default TextCell;
