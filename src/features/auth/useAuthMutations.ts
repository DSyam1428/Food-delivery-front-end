import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
import {  login, logout, register } from "./api";
import { currentUserKey } from "./useCurrentUser";
import type { IUser } from "./types";

const cacheUser = (queryClient: QueryClient, user: IUser) => {
  queryClient.setQueryDefaults(currentUserKey, { gcTime: Infinity });
  queryClient.setQueryData(currentUserKey, user);
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: async (response) => {
      if (!response.data) {
        throw new Error("Login succeeded but user details were missing");
      }
      cacheUser(queryClient, response.data);
      await queryClient.invalidateQueries({ queryKey: ["auth"], exact: true });
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: register,
    onSuccess: (response) => {
      if (response.data) {
        cacheUser(queryClient, response.data);
      }
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: async() =>  { 
      queryClient.resetQueries({ queryKey: currentUserKey, exact: true });
      queryClient.clear();
      localStorage.removeItem("guestToken");
      await queryClient.invalidateQueries({ queryKey: ["auth"], exact: true });
    },
  });
};
