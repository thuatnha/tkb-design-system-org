import React, { useState } from "react";
import { TabGroup } from "./TabGroup";

export default {
  title: "components/TabGroup",
  component: TabGroup,
  tags: ["autodocs"],
  argTypes: {
    tabs: { control: { type: "object" } },
    activeTab: { control: { type: "text" } },
    onChange: { action: "changed" },
  },
};

const defaultTabs = [
  { id: "upcoming", label: "Sắp tới" },
  { id: "past", label: "Đã qua" },
  { id: "pending", label: "Chờ duyệt" },
  { id: "draft", label: "Nháp", count: 2 },
];

export const Default = {
  render: (args) => {
    const [active, setActive] = useState("upcoming");
    return (
      <TabGroup
        {...args}
        tabs={args.tabs || defaultTabs}
        activeTab={active}
        onChange={(id) => {
          setActive(id);
          args.onChange(id);
        }}
      />
    );
  },
  args: {},
};
