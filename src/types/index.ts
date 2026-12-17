export interface RowInter  { 
  id: number;
  cells: CellInter[] 
};

export interface CellInter {
  id: number;
  isClicked: boolean
  value: string;
};