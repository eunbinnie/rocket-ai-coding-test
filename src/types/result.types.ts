export type ELEMENT_COLOR = 'black' | 'white' | 'blue' | 'red';

export interface SAJU_ELEMENT {
  id: number;
  ko: string;
  ch: string;
  element: string;
  color: ELEMENT_COLOR;
}

export type SAJU_ELEMENT_LIST = SAJU_ELEMENT[];

export interface TEXT_CELL_DATA {
  id: number;
  ch: string;
  ko: string;
}

export type TEXT_CELL_DATA_LIST = TEXT_CELL_DATA[];
