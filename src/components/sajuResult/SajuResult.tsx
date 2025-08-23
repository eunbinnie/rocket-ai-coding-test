import React from 'react';
import ResultTitle from './ResultTitle';
import ResultTable from './ResultTable';

const SajuResult = () => {
  return (
    <div className="saju-result-wrapper shadow-table-shadow relative border-[3px] border-blue-500 bg-brown-200">
      <div className="relative m-[clamp(2px,2.133vw,8px)] pb-[clamp(6px,6.667vw,25px)] pt-[clamp(8px,8.533vw,32px)]">
        <ResultTitle name="이은빈" birth="1999년 5월4일 11:24" />
        <ResultTable />
      </div>
    </div>
  );
};

export default SajuResult;
