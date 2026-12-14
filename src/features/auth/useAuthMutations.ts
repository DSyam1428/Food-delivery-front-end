import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
import { login, logout, register } from "./api";
import { currentUserKey } from "./useCurrentUser";
import type { ILoginResponse } from "./types";

const cacheUser = (queryClient: QueryClient, user: ILoginResponse) => {
  queryClient.setQueryDefaults(currentUserKey, { gcTime: Infinity });
  queryClient.setQueryData(currentUserKey, user);
};

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      cacheUser(queryClient, user);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: register,
    onSuccess: (user) => {
      cacheUser(queryClient, user);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logout,
    onSuccess: () =>  { 
      queryClient.resetQueries({ queryKey: currentUserKey, exact: true });
      queryClient.clear();
    },
  });
};
