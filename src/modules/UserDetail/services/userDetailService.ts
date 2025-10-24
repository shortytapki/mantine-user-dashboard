import { notifications } from "@mantine/notifications";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { userApi } from "~/api/userApi";
import type { UpdateUserRequest } from "~/types/user";

export const useGetUserById = (id: number) => {
  return useQuery({
    queryKey: ["user", id],
    queryFn: () => userApi.getUserById(id),
    enabled: !!id,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      userData,
    }: {
      id: number;
      userData: UpdateUserRequest;
    }) => userApi.updateUser(id, userData),
    onSuccess: (data, variables) => {
      // Обновляем кэш для конкретного пользователя
      queryClient.setQueryData(["user", variables.id], {
        data: { ...data, id: variables.id },
      });

      // Инвалидируем список пользователей для обновления
      queryClient.invalidateQueries({ queryKey: ["users"] });

      notifications.show({
        title: "Success!",
        message: "The user is updated",
        color: "green",
      });
    },
    onError: () => {
      notifications.show({
        title: "Error",
        message: "Failed to update user",
        color: "red",
      });
    },
  });
};
