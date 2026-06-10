import React from "react";
import { Divider } from "./Divider";

export default {
  title: "components/Divider",
  component: Divider,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: { type: "select" },
      options: ["horizontal", "vertical"],
    },
    thickness: {
      control: { type: "select" },
      options: ["thin", "medium", "thick"],
    },
    className: { control: { type: "text" } },
    children: { control: { type: "text" } },
  },
};

export const Horizontal = {
  args: {
    orientation: "horizontal",
    thickness: "thin",
  },
};

export const Vertical = {
  render: (args) => (
    <div className="flex h-12 items-center bg-slate-900 p-4 rounded-xl">
      <span className="text-slate-400 text-sm">Left Content</span>
      <Divider {...args} className="mx-4" />
      <span className="text-slate-400 text-sm">Right Content</span>
    </div>
  ),
  args: {
    orientation: "vertical",
    thickness: "thin",
  },
};

export const WithLabel = {
  args: {
    orientation: "horizontal",
    thickness: "thin",
    children: "Hoặc tiếp tục với",
  },
};
