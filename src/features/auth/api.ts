import axiosClient from "../../api/axiosClient";
import type { ILogin, ILoginResponse, ISignup, IUser } from "./types";

export const initialToken = async () => {
  const response = await axiosClient.get<{ requestToken: string }>("/Antiforgery/token");
  return response.data;
};

export const login = async (credentials: ILogin) => {
  const response = await axiosClient.post<ILoginResponse>("/Users/Login", credentials);
  const loginResponse = response.data;
  if (!loginResponse || loginResponse.isSuccess === false) {
    throw new Error(loginResponse?.message || "Login failed");
  }
  if (!loginResponse.data) {
    throw new Error("Login succeeded but user details were missing");
  }
  return loginResponse.data;
};

export const register = async (user: ISignup) => {
  const response = await axiosClient.post<ILoginResponse>("/Users/Register", user);
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axiosClient.get<{ data: IUser }>("/Users/currentUser");
  const currentUser = response.data;
  return currentUser?.data;
};

export const isAuthenticated = async () => {
  const response = await axiosClient.get("/Users/getusersession");
  return response?.data?.isAuthenticated;
};

export const logout = async () => {
  await axiosClient.post("/Users/logout");
};
