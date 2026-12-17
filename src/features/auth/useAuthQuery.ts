import { useQuery } from "@tanstack/react-query";
import { isAuthenticated } from "./api";

export const useAuthQuery = () => {
  return useQuery(
    {
      queryKey: ["auth"],
      queryFn: isAuthenticated
    }
  );
};