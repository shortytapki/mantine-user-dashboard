import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Container, Group, Loader, Title } from "@mantine/core";
import { useDebouncedValue } from "@mantine/hooks";

import {
  SearchBar,
  UsersListError,
  UsersNotFound,
  UsersTable,
} from "./components";
import { useGetUsers } from "./services/userListService";
import { filterUsers } from "./utils";

export const UsersList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebouncedValue(searchTerm, 300, {
    leading: true,
  });

  const pageParam = searchParams.get("page") || "1";

  const currentPage = parseInt(pageParam, 10);

  const {
    data: usersListResponse,
    isLoading,
    error,
  } = useGetUsers(currentPage);

  const handlePageChange = (page: number) => {
    setSearchParams({ page: page.toString() });
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.currentTarget.value);
  };

  const handleSearchClear = () => {
    setSearchTerm("");
  };

  const filteredUsers = filterUsers(
    usersListResponse?.data || [],
    debouncedSearchTerm
  );

  useEffect(() => {
    if (pageParam === "1") {
      setSearchParams((params) => {
        params.set("page", "1");
        return params;
      });
    }
  }, []);

  if (isLoading) {
    return (
      <Container size="lg" py="xl">
        <Group justify="center">
          <Loader size="lg" />
        </Group>
      </Container>
    );
  }

  if (error) {
    return <UsersListError />;
  }

  return (
    <Container size="lg" py="xl">
      <Title order={1} mb="xl">
        Users list
      </Title>

      <SearchBar
        mb="md"
        searchTerm={searchTerm}
        onSearch={handleSearchChange}
        onClear={handleSearchClear}
        showClearIcon={searchTerm.length > 0 && filterUsers.length > 0}
      />

      {filteredUsers.length === 0 ? (
        <UsersNotFound />
      ) : (
        <UsersTable
          users={filteredUsers}
          totalPages={usersListResponse?.total_pages}
          searchTerm={searchTerm}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      )}
    </Container>
  );
};
