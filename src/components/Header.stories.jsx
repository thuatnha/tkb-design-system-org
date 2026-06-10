import React from "react";
import { Header } from "./Header";

export default {
  title: "components/Header",
  component: Header,
  tags: ["autodocs"],
  argTypes: {
    title: { control: { type: "text" } },
    onCreateEvent: { action: "createClicked" },
    user: { control: { type: "object" } },
  },
};

export const Default = {
  args: {
    title: "Sự kiện của tôi",
    user: {
      name: "Nguyễn Văn Thuật",
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    },
  },
};

export const NoUserAvatar = {
  args: {
    title: "Quản lý báo cáo",
    user: {
      name: "Quản trị viên",
    },
  },
};
