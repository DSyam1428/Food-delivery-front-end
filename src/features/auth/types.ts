import type { IUser, ISignup } from "../../types/user-types";

export interface ILogin {
  phone?: string;
  email?: string;
  password: string;
}

export interface ILoginResponse {
  isSuccess: boolean;
  message?: string;
  data?: IUser;
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}

export interface ISignupResponse {
  isSuccess: boolean;
  message?: string;
  data?: ISignup;
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}

export interface ILogoutResponse {
  isSuccess: boolean;
  message?: string;
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}

export interface IAuthQueryResponse {
  isSuccess: boolean;
  message?: string;
  data?: { isAuthenticated: boolean };
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}

export interface User {
  isSuccess: boolean;
  message?: string;
  data?: IUser;
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}