export interface Todo {
  id: number;
  content: string;
}

export interface Meta {
  totalCount: number;
}

export interface QRCodeData {
  byteArray: string;
  shortcode: number;
}
