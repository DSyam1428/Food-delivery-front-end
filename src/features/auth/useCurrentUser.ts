import { skipToken, useQuery } from "@tanstack/react-query";
import type { IUser } from "./types";

export const currentUserKey = ["user"] as const;

export const useCurrentUser = () => {
  const { data } = useQuery<IUser>({
    queryKey: currentUserKey,
    queryFn: skipToken,
    gcTime: Infinity,
  });

  return data;
};