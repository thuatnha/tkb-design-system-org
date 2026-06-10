import React, { useState } from "react";
import { Sidebar } from "./Sidebar";

export default {
  title: "components/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
  argTypes: {
    items: { control: { type: "object" } },
    activeItem: { control: { type: "text" } },
    isCollapsed: { control: { type: "boolean" } },
    language: { control: { type: "text" } },
    onItemSelect: { action: "itemSelected" },
    onCollapseToggle: { action: "collapsedToggled" },
    onLanguageChange: { action: "languageChanged" },
  },
};

const defaultItems = [
  { id: "events", label: "Sự kiện của tôi", icon: "calendar-star" },
  { id: "reports", label: "Quản lý báo cáo", icon: "folder" },
  { id: "terms", label: "Điều khoản ban tổ chức", icon: "file" },
];

export const Desktop = {
  render: (args) => {
    const [active, setActive] = useState("events");
    const [collapsed, setCollapsed] = useState(false);
    const [lang, setLang] = useState("Vie");
    return (
      <div className="h-[600px] border border-slate-800 rounded-2xl overflow-hidden flex bg-slate-950">
        <Sidebar
          {...args}
          items={args.items || defaultItems}
          activeItem={active}
          isCollapsed={collapsed}
          language={lang}
          onItemSelect={(id) => {
            setActive(id);
            args.onItemSelect(id);
          }}
          onCollapseToggle={() => {
            setCollapsed(!collapsed);
            args.onCollapseToggle(!collapsed);
          }}
          onLanguageChange={(l) => {
            setLang(l);
            args.onLanguageChange(l);
          }}
        />
        <div className="flex-grow p-8 text-slate-400">Main Content Area</div>
      </div>
    );
  },
  args: {},
};
