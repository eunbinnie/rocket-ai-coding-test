import React from 'react';
import ResultTitle from './ResultTitle';

const SajuResult = () => {
  return (
    <div className="saju-result-wrapper relative border-[3px] border-blue-500 bg-brown-200">
      <div className="relative m-2 pb-[25px] pt-8">
        <ResultTitle name="이은빈" birth="1999년 5월4일 11:24" />
      </div>
    </div>
  );
};

export default SajuResult;
