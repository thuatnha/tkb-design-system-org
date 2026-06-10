import React, { useState } from "react";
import { RichTextEditor } from "./RichTextEditor";

export default {
  title: "components/RichTextEditor",
  component: RichTextEditor,
  tags: ["autodocs"],
  argTypes: {
    label: { control: { type: "text" } },
    placeholder: { control: { type: "text" } },
    required: { control: { type: "boolean" } },
    formatLabel: { control: { type: "text" } },
    colorLabel: { control: { type: "text" } },
    alignLabel: { control: { type: "text" } },
    insertLabel: { control: { type: "text" } },
  },
};

const InteractiveWrapper = (args) => {
  const [val, setVal] = useState("");
  return (
    <RichTextEditor
      {...args}
      value={val}
      onChange={(e) => setVal(e.target.value)}
    />
  );
};

export const Default = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    label: "Chi tiết sự kiện (*)",
    placeholder: "Mô tả nội dung chương trình, dàn nghệ sĩ khách mời...",
    required: true,
    formatLabel: "Body text",
    colorLabel: "Màu sắc",
    alignLabel: "Căn lề",
    insertLabel: "Chèn",
  },
};

export const EnglishVersion = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    label: "Event Details (*)",
    placeholder: "Enter details about the event schedule, special guests...",
    required: true,
    formatLabel: "Heading 1",
    colorLabel: "Font color",
    alignLabel: "Text alignment",
    insertLabel: "Insert media",
  },
};
