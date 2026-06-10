import React, { useState } from "react";
import { TextareaWithCounter } from "./TextareaWithCounter";

export default {
  title: "components/TextareaWithCounter",
  component: TextareaWithCounter,
  tags: ["autodocs"],
  argTypes: {
    label: { control: { type: "text" } },
    placeholder: { control: { type: "text" } },
    maxLength: { control: { type: "number" } },
    required: { control: { type: "boolean" } },
    error: { control: { type: "text" } },
  },
};

// Interactive test helper wrapper
const InteractiveWrapper = (args) => {
  const [val, setVal] = useState("");
  return (
    <TextareaWithCounter
      {...args}
      value={val}
      onChange={(e) => setVal(e.target.value)}
    />
  );
};

export const Default = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    label: "Tiêu đề sự kiện (*)",
    placeholder: "Nhập tiêu đề ngắn gọn thu hút...",
    maxLength: 100,
    required: true,
  },
};

export const WithoutLimit = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    label: "Mô tả ngắn",
    placeholder: "Nhập mô tả sự kiện...",
    maxLength: 0,
    required: false,
  },
};

export const WithError = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    label: "Tiêu đề sự kiện (*)",
    placeholder: "Nhập tiêu đề...",
    maxLength: 100,
    required: true,
    error: "Tiêu đề sự kiện không được bỏ trống!",
  },
};
