import React from 'react';

interface IRowHeaderProps {
  ch: string;
  ko: string;
}

const RowHeader = ({ ch, ko }: IRowHeaderProps) => {
  return (
    <th
      scope="row"
      className="border-r border-black py-[clamp(2px,2.13vw,8px)]"
    >
      <div className="text-[clamp(3px,3.2vw,12px)] leading-[1.4]">{ch}</div>
      <div className="text-[clamp(2px,2.13vw,8px)] font-bold leading-none">
        ({ko})
      </div>
    </th>
  );
};

export default RowHeader;
