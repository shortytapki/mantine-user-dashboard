import { useQuery } from "@tanstack/react-query";
import { userApi } from "~/api/userApi";

export const useGetUsers = (page: number = 1) => {
  return useQuery({
    queryKey: ["users", page],
    queryFn: () => userApi.getUsers(page),
    staleTime: 5 * 60 * 1000,
  });
};
