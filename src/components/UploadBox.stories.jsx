import React from "react";
import { UploadBox } from "./UploadBox";

export default {
  title: "components/UploadBox",
  component: UploadBox,
  tags: ["autodocs"],
  argTypes: {
    type: {
      control: { type: "select" },
      options: ["thumbnail", "cover", "avatar"],
    },
    value: { control: { type: "text" } },
    label: { control: { type: "text" } },
    helperText: { control: { type: "text" } },
    uploadButtonText: { control: { type: "text" } },
  },
};

export const CoverUpload = {
  args: {
    type: "cover",
    label: "Upload ảnh bìa (*)",
    helperText: "1280 x 720 px < 1Mb",
    uploadButtonText: "Chọn hình ảnh",
    value: "",
  },
};

export const ThumbnailUpload = {
  args: {
    type: "thumbnail",
    label: "Upload ảnh thumbnail",
    helperText: "720 x 958 px < 1Mb",
    uploadButtonText: "Chọn hình ảnh",
    value: "",
  },
};

export const AvatarUpload = {
  args: {
    type: "avatar",
    label: "Upload logo ban tổ chức (*)",
    helperText: "275 x 275 px < 1Mb",
    uploadButtonText: "Chọn logo",
    value: "",
  },
};

export const WithPreview = {
  args: {
    type: "cover",
    label: "Upload ảnh bìa (*)",
    helperText: "1280 x 720 px < 1Mb",
    uploadButtonText: "Chọn hình ảnh",
    value:
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=500&auto=format&fit=crop",
  },
};
