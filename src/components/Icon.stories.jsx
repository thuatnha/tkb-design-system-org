import React from "react";
import { Icon } from "./Icon";

export default {
  title: "components/Icon",
  component: Icon,
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: { type: "select" },
      options: [
        "calendar",
        "calendar-star",
        "location-pin",
        "chart-pie",
        "person",
        "person-circle",
        "receipt-list",
        "chevron-left",
        "chevron-right",
        "chevron-down",
        "plus",
        "ticket",
        "folder",
        "file",
        "pencil-paper",
        "magnifying-glass",
        "bars",
        "megaphone",
      ],
    },
    size: { control: { type: "number" } },
    strokeWidth: { control: { type: "number" } },
  },
};

export const Default = {
  args: {
    name: "ticket",
    size: 32,
    strokeWidth: 2,
  },
};

export const AllIcons = {
  render: (args) => {
    const list = [
      "calendar",
      "calendar-star",
      "location-pin",
      "chart-pie",
      "person",
      "person-circle",
      "receipt-list",
      "chevron-left",
      "chevron-right",
      "chevron-down",
      "plus",
      "ticket",
      "folder",
      "file",
      "pencil-paper",
      "magnifying-glass",
      "bars",
      "megaphone",
    ];
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-6 bg-slate-900 p-8 rounded-2xl">
        {list.map((name) => (
          <div
            key={name}
            className="flex flex-col items-center justify-center p-4 bg-slate-800 rounded-xl border border-slate-700/50 hover:border-indigo-500 transition-all duration-300"
          >
            <Icon
              name={name}
              size={args.size || 24}
              strokeWidth={args.strokeWidth || 2}
              className="text-indigo-400"
            />
            <span className="text-xs text-slate-300 mt-2 font-mono break-all text-center">
              {name}
            </span>
          </div>
        ))}
      </div>
    );
  },
  args: {
    size: 24,
    strokeWidth: 2,
  },
};
