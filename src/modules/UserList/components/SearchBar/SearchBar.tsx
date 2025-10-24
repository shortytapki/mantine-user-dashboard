import { Box, TextInput, type BoxProps } from "@mantine/core";
import { IconCancel, IconSearch } from "@tabler/icons-react";

interface SearchBarProps extends BoxProps {
  searchTerm: string;
  showClearIcon?: boolean;
  onSearch: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

export const SearchBar = ({
  searchTerm,
  onSearch,
  onClear,
  showClearIcon,
  ...props
}: SearchBarProps) => {
  return (
    <Box {...props}>
      <TextInput
        placeholder="Search by the fullname, email or ID..."
        leftSection={<IconSearch size="1rem" />}
        rightSection={
          showClearIcon ? (
            <IconCancel size="1rem" onClick={onClear} cursor="pointer" />
          ) : null
        }
        value={searchTerm}
        onChange={onSearch}
      />
    </Box>
  );
};
