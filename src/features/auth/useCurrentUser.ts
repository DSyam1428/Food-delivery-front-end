import { skipToken, useQuery } from "@tanstack/react-query";
import type { ILoginResponse } from "./types";

export const currentUserKey = ["user"] as const;

export const useCurrentUser = () => {
  const { data } = useQuery<ILoginResponse>({
    queryKey: currentUserKey,
    queryFn: skipToken,
    gcTime: Infinity,
  });

  return data;
};
