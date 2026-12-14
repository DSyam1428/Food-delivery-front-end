import axiosClient from "../../api/axiosClient";
import type { ILogin, ILoginResponse, ISignup } from "./types";

export const initialToken = async () => {
  const response = await axiosClient.get<{ requestToken: string }>("/Antiforgery/token");
  return response.data;
};

export const login = async (credentials: ILogin) => {
  const response = await axiosClient.post<ILoginResponse>("/Users/Login", credentials);
  return response.data;
};

export const register = async (user: ISignup) => {
  const response = await axiosClient.post<ILoginResponse>("/Users/Register", user);
  return response.data;
};

export const logout = async () => {
  await axiosClient.post("/Users/Logout");
};
