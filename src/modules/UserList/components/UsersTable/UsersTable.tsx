import { Anchor, Group, Pagination, Table, Text } from "@mantine/core";
import type { User } from "~/types/user";

interface UsersTableProps {
  users: User[];
  searchTerm: string;
  totalPages?: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const UsersTable = ({
  users,
  totalPages,
  searchTerm,
  currentPage,
  onPageChange,
}: UsersTableProps) => {
  return (
    <>
      <Table striped highlightOnHover>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>ID</Table.Th>
            <Table.Th>Fisrt name</Table.Th>
            <Table.Th>Last name</Table.Th>
            <Table.Th>Email</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {users.map((user: User) => (
            <Table.Tr key={user.id}>
              <Table.Td>
                <Anchor href={`/users/${user.id}`} underline="hover">
                  {user.id}
                </Anchor>
              </Table.Td>
              <Table.Td>{user.first_name}</Table.Td>
              <Table.Td>{user.last_name}</Table.Td>
              <Table.Td>{user.email}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>

      {!searchTerm && totalPages && (
        <Group justify="center" mt="xl">
          <Pagination
            total={totalPages}
            value={currentPage}
            onChange={onPageChange}
            size="sm"
          />
        </Group>
      )}

      {searchTerm && (
        <Text size="sm" c="dimmed" mt="md">
          Found users: {users.length}
        </Text>
      )}
    </>
  );
};
