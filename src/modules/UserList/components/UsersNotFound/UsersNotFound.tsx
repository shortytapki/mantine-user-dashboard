import { Alert } from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";

export const UsersNotFound = () => {
  return (
    <Alert
      icon={<IconAlertCircle size="1rem" />}
      title="Nothing found..."
      color="blue"
    >
      Nothing was found, try to change the search term
    </Alert>
  );
};
