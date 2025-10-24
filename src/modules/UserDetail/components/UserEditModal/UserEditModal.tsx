import { Modal } from "@mantine/core";

import { type User } from "~/types/user";

import { EditForm } from "./EditForm";

interface EditUserModalProps {
  opened: boolean;
  onClose: () => void;
  user: User;
}

export const UserEditModal = ({
  opened,
  onClose,
  user,
}: EditUserModalProps) => {
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Редактировать пользователя"
      size="md"
    >
      <EditForm user={user} onClose={onClose} />
    </Modal>
  );
};
