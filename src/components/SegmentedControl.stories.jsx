import React, { useState } from "react";
import { SegmentedControl } from "./SegmentedControl";

export default {
  title: "components/SegmentedControl",
  component: SegmentedControl,
  tags: ["autodocs"],
  argTypes: {
    options: { control: { type: "object" } },
  },
};

const InteractiveWrapper = (args) => {
  const [val, setVal] = useState("offline");
  return <SegmentedControl {...args} value={val} onChange={setVal} />;
};

export const VenueTypeSelector = {
  render: (args) => <InteractiveWrapper {...args} />,
  args: {
    options: [
      { id: "offline", label: "Offline", icon: "location-pin" },
      { id: "online", label: "Online", icon: "calendar-star" },
    ],
  },
};
