export interface ILogin {
  phone?: string;
  email?: string;
  password: string;
}

export interface IUser {
  id: number;
  name: string;
  email: string;
  role: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalcode: string;
  profilepicture: string | null;
}

export interface ILoginResponse {
  isSuccess: boolean;
  message?: string;
  data?: IUser;
  Error?: Array<{ code: string; Field: string; message: string }>;
  traceId?: string;
}

export interface ISignup {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  postalcode?: string;
  country?: string;
  image?: string;
}

export interface ISignupResponse {
  isSuccess: boolean;
  message?: string;
  data?: IUser;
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
