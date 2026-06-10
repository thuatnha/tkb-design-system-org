import React, { useState } from "react";
import { Pagination } from "./Pagination";

export default {
  title: "components/Pagination",
  component: Pagination,
  tags: ["autodocs"],
  argTypes: {
    currentPage: { control: { type: "number" } },
    totalPages: { control: { type: "number" } },
    onPageChange: { action: "changed" },
  },
};

export const Default = {
  render: (args) => {
    const [page, setPage] = useState(1);
    return (
      <Pagination
        {...args}
        currentPage={page}
        totalPages={args.totalPages || 5}
        onPageChange={(p) => {
          setPage(p);
          args.onPageChange(p);
        }}
      />
    );
  },
  args: {
    totalPages: 5,
  },
};
