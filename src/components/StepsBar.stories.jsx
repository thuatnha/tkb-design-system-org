import React from "react";
import { StepsBar } from "./StepsBar";

export default {
  title: "components/StepsBar",
  component: StepsBar,
  tags: ["autodocs"],
  argTypes: {
    activeStep: { control: { type: "number", min: 1, max: 5 } },
    steps: { control: { type: "object" } },
  },
};

export const FirstStepActive = {
  args: {
    activeStep: 1,
    steps: [
      "Thông tin sự kiện",
      "Cấu hình vé",
      "Cấu hình sơ đồ",
      "Cấu hình thanh toán",
      "Hoàn tất",
    ],
  },
};

export const ThirdStepActive = {
  args: {
    activeStep: 3,
    steps: [
      "Thông tin sự kiện",
      "Cấu hình vé",
      "Cấu hình sơ đồ",
      "Cấu hình thanh toán",
      "Hoàn tất",
    ],
  },
};

export const Completed = {
  args: {
    activeStep: 5,
    steps: [
      "Thông tin sự kiện",
      "Cấu hình vé",
      "Cấu hình sơ đồ",
      "Cấu hình thanh toán",
      "Hoàn tất",
    ],
  },
};
