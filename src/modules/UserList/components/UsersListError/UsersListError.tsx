import { Alert, Container } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";

export const UsersListError = () => {
  return (
    <Container size="lg" py="xl">
      <Alert
        icon={<IconAlertCircle size="1rem" />}
        title="Error..."
        color="red"
      >
        Failed to load users, try again later...
      </Alert>
    </Container>
  );
};
