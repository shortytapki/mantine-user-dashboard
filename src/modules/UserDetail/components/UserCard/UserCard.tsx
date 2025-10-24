import { Avatar, Button, Card, Group, Stack, Text } from "@mantine/core";
import { IconEdit, IconUser } from "@tabler/icons-react";

import type { User } from "~/types/user";

interface UserCardProps {
  user: User;
  onEdit: () => void;
}

export const UserCard = ({ user, onEdit }: UserCardProps) => {
  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder>
      <Stack gap="md">
        <Group>
          <Avatar src={user.avatar} size="xl" radius="md">
            <IconUser size="2rem" />
          </Avatar>
          <div>
            <Text size="xl" fw={600}>
              {user.first_name} {user.last_name}
            </Text>
            <Text size="sm" c="dimmed">
              ID: {user.id}
            </Text>
          </div>
        </Group>

        <Stack gap="xs">
          <Group>
            <Text fw={500} size="sm" c="dimmed">
              Email:
            </Text>
            <Text>{user.email}</Text>
          </Group>
        </Stack>

        <Group mt="md">
          <Button leftSection={<IconEdit size="1rem" />} onClick={onEdit}>
            Edit
          </Button>
        </Group>
      </Stack>
    </Card>
  );
};
