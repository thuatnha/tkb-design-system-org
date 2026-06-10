import React, { useState } from "react";
import { SearchInput } from "./SearchInput";

export default {
  title: "components/SearchInput",
  component: SearchInput,
  tags: ["autodocs"],
  argTypes: {
    placeholder: { control: { type: "text" } },
    value: { control: { type: "text" } },
    buttonText: { control: { type: "text" } },
    showButton: { control: { type: "boolean" } },
    onSearch: { action: "searched" },
    onClear: { action: "cleared" },
  },
};

export const Default = {
  render: (args) => {
    const [search, setSearch] = useState("");
    return (
      <SearchInput
        {...args}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onSearch={(val) => {
          args.onSearch(val);
        }}
        onClear={() => {
          setSearch("");
          args.onClear();
        }}
      />
    );
  },
  args: {
    placeholder: "Tên sự kiện...",
    buttonText: "Tìm kiếm",
    showButton: true,
  },
};

export const NoButton = {
  args: {
    placeholder: "Tìm kiếm nhanh...",
    showButton: false,
  },
};
