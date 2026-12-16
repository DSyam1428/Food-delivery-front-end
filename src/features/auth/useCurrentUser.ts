import {  useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "./api";
import type { IUser } from "./types";
import { useAuthQuery } from "./useAuthQuery";

export const currentUserKey = ["user"] as const;

export const useCurrentUser = () => {
  const { data: isAuthenticated } = useAuthQuery();
  console.log(isAuthenticated)
  const { data, isLoading } = useQuery<IUser>({
    queryKey: currentUserKey,
    queryFn: getCurrentUser,
    gcTime: Infinity,
    enabled: isAuthenticated === true,
  });

  return { data, isLoading };
};