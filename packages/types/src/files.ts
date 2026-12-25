export const FORMAT_OPTIONS = ["large", "medium", "small", "thumbnail"] as const;

export type TFormatKey = (typeof FORMAT_OPTIONS)[number];

export interface IFormats {
  filename: string;
  height: number;
  mimetype: string;
  path: string;
  size: number;
  url: string;
  width: number;
}

export type TFormats = Partial<Record<TFormatKey, IFormats>>;

export interface IFilesModel {
  createdAt: Date;
  dominantColor: null | string;
  filename: string;
  formats: null | TFormats;
  height: null | number;
  id: string;
  mimetype: string;
  originalFilename: string;
  path: string;
  placeholder: null | string;
  size: number;
  updatedAt: Date;
  url: string;
  width: null | number;
}
