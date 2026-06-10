import React, { useState } from "react";
import { TicketTypeListItem } from "./TicketTypeListItem";

export default {
  title: "components/TicketTypeListItem",
  component: TicketTypeListItem,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: { type: "select" },
      options: ["Vie", "Eng"],
    },
  },
};

const InteractiveTemplate = (args) => {
  const [ticket] = useState({
    id: "1",
    name: args.ticket?.name || "Vip 1",
  });

  return (
    <div className="bg-slate-950 p-6 rounded-xl max-w-lg">
      <TicketTypeListItem
        {...args}
        ticket={ticket}
        onActionClick={(id) => {
          alert(`Clicked action menu for ticket ID: ${id}`);
          if (args.onActionClick) args.onActionClick(id);
        }}
      />
      <div className="mt-4 text-xs text-slate-500 font-mono">
        Current State: {JSON.stringify(ticket)}
      </div>
    </div>
  );
};

export const Vip1 = {
  render: (args) => <InteractiveTemplate {...args} />,
  args: {
    language: "Vie",
    ticket: {
      id: "1",
      name: "Vip 1",
    },
  },
};

export const Vip2 = {
  render: (args) => <InteractiveTemplate {...args} />,
  args: {
    language: "Vie",
    ticket: {
      id: "2",
      name: "Vip 2",
    },
  },
};

export const Vip3 = {
  render: (args) => <InteractiveTemplate {...args} />,
  args: {
    language: "Vie",
    ticket: {
      id: "3",
      name: "Vip 3",
    },
  },
};
