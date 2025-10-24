import { Button, Group, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";

import type { User } from "~/types/user";

import { useUpdateUser } from "../../services/userDetailService";

interface EditFormAsyncProps {
  user: User;
  onClose: () => void;
}

export const EditForm = ({ user, onClose }: EditFormAsyncProps) => {
  const updateUserMutation = useUpdateUser();

  const form = useForm({
    initialValues: {
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
    },
    validate: {
      first_name: (value) =>
        value.trim().length < 1 ? "Field is required" : null,
      last_name: (value) =>
        value.trim().length < 1 ? "Field is required" : null,
      email: (value) => {
        if (!value.trim()) return "Field is required";
        if (!/^\S+@\S+\.\S+$/.test(value)) return "Invalid email";
        return null;
      },
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    updateUserMutation.mutate(
      {
        id: user.id,
        userData: values,
      },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <TextInput
          label="Firs tname"
          placeholder="First name"
          required
          {...form.getInputProps("first_name")}
        />

        <TextInput
          label="Last name"
          placeholder="Field is required"
          required
          {...form.getInputProps("last_name")}
        />

        <TextInput
          label="Email"
          placeholder="Email"
          required
          type="email"
          {...form.getInputProps("email")}
        />

        <Group justify="flex-end" mt="md">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            loading={updateUserMutation.isPending}
            disabled={!form.isValid()}
          >
            Save
          </Button>
        </Group>
      </Stack>
    </form>
  );
};
