import axiosClient from "../../api/axiosClient";
import type { ILogin, ILoginResponse, IAuthQueryResponse } from "./types";
import type { IUser, ISignup } from "../../types/user-types";

export const initialToken = async () => {
  const response = await axiosClient.get<{ requestToken: string }>("/Antiforgery/token");
  return response.data;
};

export const login = async (credentials: ILogin) : Promise<ILoginResponse>  => {
  const response = await axiosClient.post<ILoginResponse>("/Users/Login", credentials);
  const loginResponse = response.data;
  if (!loginResponse || loginResponse.isSuccess === false) {
    throw new Error(loginResponse?.message || "Login failed");
  }
  if (!loginResponse.data) {
    throw new Error("Login succeeded but user details were missing");
  }
  return loginResponse;
};

export const register = async (user: ISignup) => {
  const response = await axiosClient.post<IUser>("/Users/Register", user);
  return response;
};

export const getCurrentUser = async () => {
  const response = await axiosClient.get<{ data: IUser }>("/Users/currentUser");
  const currentUser = response.data;
  return currentUser?.data;
};

export const updateUser = async (user: IUser) => {
  const response = await axiosClient.put<{
    isSuccess: boolean;
    message?: string;
    data?: IUser;
  }>("/Users/updateUser", user);

  if (!response.data.isSuccess || !response.data.data) {
    throw new Error(response.data.message || "User update failed");
  }

  return response.data.data;
};

export const isAuthenticated = async () : Promise<boolean> => {
  const response = await axiosClient.get<IAuthQueryResponse>("/Users/getusersession");
  const sessionData = response?.data;
  if (sessionData.isSuccess === false || !sessionData.data) {
    return false;
  }

  return sessionData.data.isAuthenticated;
};

export const logout = async () => {
  await axiosClient.post("/Users/logout");
};
