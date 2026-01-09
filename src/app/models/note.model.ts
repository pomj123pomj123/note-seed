export interface Note {
  title: string;
  done: boolean;
  createDate: number; // 當天 00:00
  createAt: number;   // 實際建立時間
}