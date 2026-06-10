import React from "react";
import { EventCard } from "./EventCard";
import eventBanner from "../assets/event_banner.png";

export default {
  title: "components/EventCard",
  component: EventCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: { type: "text" } },
    items: { control: { type: "object" } },
    imageSrc: { control: { type: "text" } },
    status: {
      control: { type: "select" },
      options: ["green", "brand", "gray", "yellow", "red"],
    },
    statusLabel: { control: { type: "text" } },
    onAction: { action: "actionClicked" },
  },
};

export const Upcoming = {
  args: {
    title: "Nhà Hát Kịch IDECAF: NGƯỜI LẠ NGƯỜI THƯƠNG RỒI NGƯỜI DƯNG",
    items: [
      { id: 1, icon: "calendar", content: "20:00, Thứ 7, 01 tháng 04, 2023" },
      {
        id: 2,
        icon: "location-pin",
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">
              Cung thể thao Quần Ngựa
            </span>
            <span className="text-2xs text-slate-500 mt-0.5">
              30 Văn Cao, Liễu Giai, Ba Đình, Hà Nội
            </span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    status: "brand",
    statusLabel: "Sắp tới",
  },
};

export const Draft = {
  args: {
    title: "Nhà Hát Kịch IDECAF: KỊCH BẢN THỬ NGHIỆM ĐẬM CHẤT NGHỆ THUẬT",
    items: [
      {
        id: 1,
        icon: "calendar",
        content: "18:00, Chủ Nhật, 15 tháng 06, 2026",
      },
      {
        id: 2,
        icon: "location-pin",
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">
              Nhà hát Lớn Hà Nội
            </span>
            <span className="text-2xs text-slate-500 mt-0.5">
              1 Tràng Tiền, Hoàn Kiếm, Hà Nội
            </span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    status: "gray",
    statusLabel: "Nháp",
  },
};
