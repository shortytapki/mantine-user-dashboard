import { Link } from "react-router-dom";

import { Anchor, Button, Group, Title } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";

export const PageHeader = () => {
  return (
    <>
      <Group mb="xl">
        <Anchor component={Link} to="/">
          <Button leftSection={<IconArrowLeft size="1rem" />} variant="light">
            Back to the list
          </Button>
        </Anchor>
      </Group>

      <Title order={1} mb="xl">
        Users information
      </Title>
    </>
  );
};
