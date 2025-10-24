import { Link } from "react-router-dom";

import { Alert, Anchor, Button, Container, Group } from "@mantine/core";
import { IconAlertCircle, IconArrowLeft } from "@tabler/icons-react";

export const UserDetailError = () => {
  return (
    <Container size="md" py="xl">
      <Alert icon={<IconAlertCircle size="1rem" />} title="Error" color="red">
        The user was not found or we got net error...
      </Alert>
      <Group mt="md">
        <Anchor component={Link} to="/">
          <Button leftSection={<IconArrowLeft size="1rem" />} variant="light">
            Back to the list
          </Button>
        </Anchor>
      </Group>
    </Container>
  );
};
