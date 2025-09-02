// const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL}${process.env.NEXT_PUBLIC_VERSION}`;
// export const API_URL = `${process.env.NEXT_PUBLIC_API_URL}`;
// export const NEXT_APP_BASE_URL = `${process.env.NEXT_PUBLIC_APP_API_URL}`;

// export const generateFilePath = (fileName: any) => {
//   return `${process.env.NEXT_PUBLIC_API_URL}/uploads/${fileName}`;
// };

// console.log("BASE_URL", BASE_URL);

// export default BASE_URL;

// export const url = "http://localhost:2025/v1";

// export type GeneralApiResponse<T = unknown> = {
//   token(token: any): any;
//   _id: any;
//   message: string;
//   data: T;
// };

// export type GeneralApiResponsePagination<T = unknown> = {
//   message: string;
//   data: T[];
//   total: number;
// };

// export type ReactSelectFormat = {
//   label: string;
//   value: string;
// };

export const url = "http://localhost:2025/v1";

export const generateFilePath = (fileName: any) => {
  if (typeof fileName == "undefined" || fileName == null) {
    // return logo
  }

  if (typeof fileName != "string") {
    return fileName;
  }

  if (fileName.startsWith("http")) {
    return fileName;
  }

  return `http://localhost:2025/uploads/${fileName}`;
};
export default url;
