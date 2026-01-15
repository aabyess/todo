export interface Todo {
  id: number;          // 할 일 고유 ID
  name: string;        // 할 일 제목
  isCompleted: boolean;// 완료 여부
  memo?: string;       // ?-> 있을 수도, 없을 수도 있음
  imageUrl?: string;   // 상세 페이지에서만 쓰는 옵션
}