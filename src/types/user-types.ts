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