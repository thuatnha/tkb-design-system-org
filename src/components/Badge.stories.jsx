import React from "react";
import { Badge } from "./Badge";

export default {
  title: "components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outline", "dot"],
    },
    color: {
      control: { type: "select" },
      options: ["green", "brand", "gray", "yellow", "red"],
    },
    label: { control: { type: "text" } },
  },
};

export const Filled = {
  args: {
    variant: "filled",
    color: "brand",
    label: "Sắp tới",
  },
};

export const Outline = {
  args: {
    variant: "outline",
    color: "red",
    label: "Đã hủy",
  },
};

export const Dot = {
  args: {
    variant: "dot",
    color: "yellow",
    label: "Chờ duyệt",
  },
};

export const ShowcaseAll = {
  render: () => (
    <div className="flex flex-col gap-4 bg-slate-900 p-6 rounded-xl">
      <div className="flex items-center gap-3">
        <Badge variant="filled" color="brand">
          Sắp tới
        </Badge>
        <Badge variant="filled" color="gray">
          Nháp (2)
        </Badge>
        <Badge variant="filled" color="yellow">
          Chờ duyệt
        </Badge>
        <Badge variant="filled" color="red">
          Bị từ chối
        </Badge>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="outline" color="brand">
          Sắp tới
        </Badge>
        <Badge variant="outline" color="gray">
          Nháp (2)
        </Badge>
        <Badge variant="outline" color="yellow">
          Chờ duyệt
        </Badge>
        <Badge variant="outline" color="red">
          Bị từ chối
        </Badge>
      </div>
      <div className="flex items-center gap-3">
        <Badge variant="dot" color="brand">
          Sắp tới
        </Badge>
        <Badge variant="dot" color="gray">
          Nháp (2)
        </Badge>
        <Badge variant="dot" color="yellow">
          Chờ duyệt
        </Badge>
        <Badge variant="dot" color="red">
          Bị từ chối
        </Badge>
      </div>
    </div>
  ),
};
