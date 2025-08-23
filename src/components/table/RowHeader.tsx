import React from 'react';

interface IRowHeaderProps {
  ch: string;
  ko: string;
}

const RowHeader = ({ ch, ko }: IRowHeaderProps) => {
  return (
    <th scope="row" className="border-r border-black py-2">
      <div className="text-xs leading-[1.4]">{ch}</div>
      <div className="text-[8px] font-bold leading-none">({ko})</div>
    </th>
  );
};

export default RowHeader;
