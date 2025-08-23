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
import RowHeader from '../table/RowHeader';
import ElementCell from '../table/ElementCell';
import TextCell from '../table/TextCell';
import MultiTextCell from '../table/MultiTextCell';

const ResultTable = () => {
  return (
    <table className="mx-[clamp(2px,3.2vw,12px)] mt-[clamp(2px,6.933vw,26px)] w-[calc(100%-(clamp(2px,6.4vw,24px)))] table-fixed border-r border-black">
      <thead className="border-b border-black">
        <tr>
          <th className="border-r border-black">&nbsp;</th>
          {THEAD.map((item, index) => (
            <th
              key={item + index}
              scope="col"
              className="border-r-[0.5px] border-gray-500 py-[clamp(2px,3.2vw,12px)] text-[clamp(1px,5.3vw,20px)] leading-none last:border-none"
            >
              {item}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        <tr className="border-b border-black">
          <RowHeader ch="十星" ko="십성" />
          {SIP_SEONG.map((item) => (
            <TextCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b-[0.5px] border-gray-400">
          <RowHeader ch="天干" ko="천간" />
          {CHEON_GAN.map((item) => (
            <ElementCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b border-black">
          <RowHeader ch="地支" ko="지지" />
          {JI_JI.map((item) => (
            <ElementCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b border-black">
          <RowHeader ch="十星" ko="십성" />
          {SIP_SEONG_RELATION.map((item) => (
            <TextCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b border-black">
          <RowHeader ch="十二運星" ko="십이운성" />
          {TWELVE_UNSEONG.map((item) => (
            <TextCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b border-black">
          <RowHeader ch="十二神殺" ko="십이신살" />
          {TWELVE_SHINSAL.map((item) => (
            <TextCell key={item.id} item={item} />
          ))}
        </tr>

        <tr className="border-b border-black">
          <RowHeader ch="貴人" ko="귀인" />
          {GWI_IN.map((item, index) => (
            <td
              key={index}
              className="border-r-[0.5px] border-gray-500 last:border-none"
            >
              {item.length > 0 ? (
                <MultiTextCell item={item} />
              ) : (
                <span className="text-[clamp(1px,2.667vw,10px)] font-bold">
                  (없음)
                </span>
              )}
            </td>
          ))}
        </tr>
      </tbody>
    </table>
  );
};

export default ResultTable;
