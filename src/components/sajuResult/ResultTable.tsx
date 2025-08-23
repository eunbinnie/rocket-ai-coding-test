import React from 'react';
import {
  CHEON_GAN,
  GWI_IN,
  JI_JI,
  SIP_SEONG,
  SIP_SEONG_RELATION,
  THEAD,
  TWELVE_SHINSAL,
  TWELVE_UNSEONG,
} from '@/constants/sajuTableData';

const ResultTable = () => {
  return (
    <table className="mx-3 mt-[26px] w-[calc(100%-24px)] table-fixed border-r border-black">
      <thead className="border-b border-black">
        <tr>
          <th className="border-r border-black">&nbsp;</th>
          {THEAD.map((item, index) => (
            <th
              key={item + index}
              scope="col"
              className="border-r-[0.5px] border-gray-500 py-3 text-xl leading-none last:border-none"
            >
              {item}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr className="border-b border-black">
          <th scope="row" className="border-r border-black py-2">
            <div className="text-xs leading-[1.4]">十星</div>
            <div className="text-[8px] font-bold leading-none">(십성)</div>
          </th>
          {SIP_SEONG.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">{item.ch}</span>
                <span className="text-[10px] font-bold">({item.ko})</span>
              </div>
            </td>
          ))}
        </tr>

        <tr className="border-b-[0.5px] border-gray-400">
          <th scope="row" className="border-r border-black">
            <div className="text-xs leading-[1.4]">天干</div>
            <div className="text-[8px] font-bold leading-none">(천간)</div>
          </th>
          {CHEON_GAN.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="mx-[5px] my-[6px] flex aspect-square flex-col justify-center rounded-xl bg-gray-800 p-2">
                <div className="text-[8px] leading-[1.2] text-white">
                  {item.ko}
                </div>
                <div className="text-2xl leading-none text-white">
                  {item.ch}
                </div>
                <div className="text-[8px] leading-[1.2] text-white">
                  {item.elment}
                </div>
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
          {JI_JI.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="mx-[5px] my-[6px] flex aspect-square flex-col justify-center rounded-xl bg-teal-500 p-2">
                <div className="text-[8px] leading-[1.2] text-white">
                  {item.ko}
                </div>
                <div className="text-2xl leading-none text-white">
                  {item.ch}
                </div>
                <div className="text-[8px] leading-[1.2] text-white">
                  {item.elment}
                </div>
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
          {SIP_SEONG_RELATION.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">{item.ch}</span>
                <span className="text-[10px] font-bold">({item.ko})</span>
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
          {TWELVE_UNSEONG.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">{item.ch}</span>
                <span className="text-[10px] font-bold">({item.ko})</span>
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
          {TWELVE_SHINSAL.map((item) => (
            <td
              key={item.id}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              <div className="flex flex-col justify-center">
                <span className="text-[15px] leading-[1.4]">{item.ch}</span>
                <span className="text-[10px] font-bold">({item.ko})</span>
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
          {GWI_IN.map((item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              {item.length > 0 ? (
                <div className="flex flex-col justify-center gap-[6px]">
                  {item.map((item) => (
                    <div key={item.id} className="flex flex-col justify-center">
                      <span className="text-[15px] leading-[1.4]">
                        {item.ch}
                      </span>
                      <span className="text-[10px] font-bold">({item.ko})</span>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-[10px] font-bold">(없음)</span>
              )}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
};

export default ResultTable;
