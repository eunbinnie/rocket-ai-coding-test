import { SAJU_ELEMENT_LIST, TEXT_CELL_DATA_LIST } from '@/types/result.types';

export const THEAD = ['時', '日', '月', '年'];

export const SIP_SEONG: TEXT_CELL_DATA_LIST = [
  { id: 1, ch: '傷官', ko: '상관' },
  { id: 2, ch: '比肩', ko: '비견' },
  { id: 3, ch: '傷官', ko: '상관' },
  { id: 4, ch: '傷官', ko: '상관' },
];

export const CHEON_GAN: SAJU_ELEMENT_LIST = [
  { id: 1, ko: '임', ch: '壬', element: '陽水', color: 'black' },
  { id: 2, ko: '정', ch: '丁', element: '陰火', color: 'red' },
  { id: 3, ko: '계', ch: '癸', element: '陰水', color: 'black' },
  { id: 4, ko: '계', ch: '癸', element: '陰水', color: 'black' },
];

export const JI_JI: SAJU_ELEMENT_LIST = [
  { id: 1, ko: '인', ch: '寅', element: '陽木', color: 'blue' },
  { id: 2, ko: '사', ch: '巳', element: '陰火', color: 'red' },
  { id: 3, ko: '해', ch: '亥', element: '陰水', color: 'black' },
  { id: 4, ko: '유', ch: '酉', element: '陰金', color: 'white' },
];

export const SIP_SEONG_RELATION: TEXT_CELL_DATA_LIST = [
  { id: 1, ch: '比肩', ko: '비견' },
  { id: 2, ch: '劫財', ko: '겁재' },
  { id: 3, ch: '食神', ko: '식신' },
  { id: 4, ch: '偏財', ko: '편재' },
];

export const TWELVE_UNSEONG: TEXT_CELL_DATA_LIST = [
  { id: 1, ch: '死', ko: '사' },
  { id: 2, ch: '帝旺', ko: '제왕' },
  { id: 3, ch: '胎', ko: '태' },
  { id: 4, ch: '長生', ko: '장생' },
];

export const TWELVE_SHINSAL: TEXT_CELL_DATA_LIST = [
  { id: 1, ch: '劫殺', ko: '겁살' },
  { id: 2, ch: '地殺', ko: '지살' },
  { id: 3, ch: '驛馬殺', ko: '역마살' },
  { id: 4, ch: '將星殺', ko: '장성살' },
];

export const GWI_IN = [
  [],
  [],
  [
    {
      id: 1,
      ch: '天乙',
      ko: '천을귀인',
    },
  ],
  [
    { id: 1, ch: '天乙', ko: '천을귀인' },
    { id: 2, ch: '太極', ko: '태극귀인' },
    { id: 3, ch: '文昌', ko: '문창귀인' },
  ],
];
