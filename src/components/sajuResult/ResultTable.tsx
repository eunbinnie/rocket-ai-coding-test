import React from 'react';

const ResultTable = () => {
  return (
    <table className="mx-3 mt-[26px] w-[calc(100%-24px)] table-fixed border-r border-black">
      <thead className="border-b border-black">
        <tr className="">
          <th className="border-r border-black">&nbsp;</th>
          <th
            scope="col"
            className="border-r-[0.5px] border-gray-500 py-3 text-xl leading-none"
          >
            時
          </th>
          <th
            scope="col"
            className="border-r-[0.5px] border-gray-500 py-3 text-xl leading-none"
          >
            日
          </th>
          <th
            scope="col"
            className="border-r-[0.5px] border-gray-500 py-3 text-xl leading-none"
          >
            月
          </th>
          <th scope="col" className="py-3 text-xl leading-none">
            年
          </th>
        </tr>
      </thead>
      <tbody>
        {/* 십성 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-xs leading-[1.4]">十星</div>
            <div className="text-[8px] font-bold leading-none">(십성)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">傷官</span>
                <span className="text-[10px] font-bold">(상관)</span>
              </div>
            </td>
          ))}
        </tr>
        {/* 천간 */}
        <tr className="border-b-[0.5px] border-gray-400">
          <th scope="row" className="border-r border-black">
            <div className="text-xs leading-[1.4]">天干</div>
            <div className="text-[8px] font-bold leading-none">(천간)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="mx-[5px] my-[6px] flex aspect-square flex-col justify-center rounded-xl bg-gray-800 p-2">
                <div className="text-[8px] leading-[1.2] text-white">임</div>
                <div className="text-2xl leading-none text-white">甲</div>
                <div className="text-[8px] leading-[1.2] text-white">陽木</div>
              </div>
            </td>
          ))}
        </tr>
        {/* 지지 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black">
            <div className="text-xs leading-[1.4]">地支</div>
            <div className="text-[8px] font-bold leading-none">(지지)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="mx-[5px] my-[6px] flex aspect-square flex-col justify-center rounded-xl bg-teal-500 p-2">
                <div className="text-[8px] leading-[1.2] text-white">임</div>
                <div className="text-2xl leading-none text-white">甲</div>
                <div className="text-[8px] leading-[1.2] text-white">陽木</div>
              </div>
            </td>
          ))}
        </tr>
        {/* 십성 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-xs leading-[1.4]">十星</div>
            <div className="text-[8px] font-bold leading-none">(십성)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">比肩</span>
                <span className="text-[10px] font-bold">(비견)</span>
              </div>
            </td>
          ))}
        </tr>
        {/* 십이운성 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-[10px] leading-[1.4]">十二運星</div>
            <div className="text-[8px] font-bold leading-none">(십이운성)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">死</span>
                <span className="text-[10px] font-bold">(사)</span>
              </div>
            </td>
          ))}
        </tr>
        {/* 십이신살 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-[10px] leading-[1.4]">十二神殺</div>
            <div className="text-[8px] font-bold leading-none">(십이신살)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">驛馬殺</span>
                <span className="text-[10px] font-bold">(역마살)</span>
              </div>
            </td>
          ))}
        </tr>
        {/* 귀인 */}
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-xs leading-[1.4]">貴人</div>
            <div className="text-[8px] font-bold leading-none">(귀인)</div>
          </th>
          {Array.from({ length: 4 }).map((_item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center gap-[6px]">
                <div className="flex flex-col justify-center">
                  <span className="text-[15px] leading-[1.4]">天乙</span>
                  <span className="text-[10px] font-bold">(천을귀인)</span>
                </div>
                <div className="flex flex-col justify-center">
                  <span className="text-[15px] leading-[1.4]">太極</span>
                  <span className="text-[10px] font-bold">(태극귀인)</span>
                </div>
              </div>
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
};

export default ResultTable;
