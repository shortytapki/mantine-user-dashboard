import { Container, Group, Loader } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { useParams } from "react-router-dom";

import {
  PageHeader,
  UserCard,
  UserDetailError,
  UserEditModal,
} from "./components";
import { useGetUserById } from "./services/userDetailService";

export const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const userId = parseInt(id || "0", 10);
  const { data: userByIdResponse, isLoading, error } = useGetUserById(userId);
  const [opened, { open, close }] = useDisclosure(false);

  if (isLoading) {
    return (
      <Container size="md" py="xl">
        <Group justify="center">
          <Loader size="lg" />
        </Group>
      </Container>
    );
  }

  if (error || !userByIdResponse?.data) {
    return <UserDetailError />;
  }

  const user = userByIdResponse.data;

  return (
    <Container size="md" py="xl">
      <PageHeader />
      <UserCard user={user} onEdit={open} />
      <UserEditModal opened={opened} onClose={close} user={user} />
    </Container>
  );
};

export default UserDetail;
