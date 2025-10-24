import type { User } from "~/types/user";

export const filterUsers = (users: User[], searchTerm: string) =>
  users.filter((user: User) => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      user.first_name.toLowerCase().includes(searchLower) ||
      user.last_name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      user.id.toString().includes(searchTerm)
    );
  });
