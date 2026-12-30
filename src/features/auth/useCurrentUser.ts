import {  useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "./api";
import type { IUser } from "../../types/user-types";
import { useAuthQuery } from "./useAuthQuery";

export const currentUserKey = ["user"] as const;

export const useCurrentUser = () => {
  const { data: isAuthenticated, isLoading: isAuthLoading } = useAuthQuery();

  const { data: user, isLoading: isUserLoading } = useQuery<IUser>({
    queryKey: currentUserKey,
    queryFn: getCurrentUser,
    gcTime: Infinity,
    enabled: isAuthenticated === true,
  });

  return { data: user, isLoading: isAuthLoading || isUserLoading };
};