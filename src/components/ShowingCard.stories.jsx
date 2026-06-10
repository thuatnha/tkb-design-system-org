import React, { useState } from "react";
import { ShowingCard } from "./ShowingCard";

export default {
  title: "components/ShowingCard",
  component: ShowingCard,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: { type: "select" },
      options: ["Vie", "Eng"],
    },
    showingIndex: { control: { type: "number" } },
    isExpanded: { control: { type: "boolean" } },
  },
};

const InteractiveTemplate = (args) => {
  const [showings, setShowings] = useState([
    {
      id: "show_1",
      date: "2026-06-15",
      startTime: "19:00",
      endTime: "22:00",
      ticketTypes: [
        { id: "t1", name: "Vip 1" },
        { id: "t2", name: "Vip 2" },
        { id: "t3", name: "Vip 3" },
      ],
    },
    {
      id: "show_2",
      date: "2026-06-16",
      startTime: "19:00",
      endTime: "22:00",
      ticketTypes: [],
    },
  ]);
  const [expandedId, setExpandedId] = useState("show_1");

  const handleShowingChange = (id, updatedShowing) => {
    setShowings((prev) => prev.map((s) => (s.id === id ? updatedShowing : s)));
  };

  return (
    <div className="bg-slate-950 p-6 rounded-xl max-w-4xl flex flex-col gap-6">
      <div className="text-sm font-semibold text-slate-400">
        Demo Showcase: 2 Showings (Use dropdown in Showing 2 to copy from
        Showing 1)
      </div>

      {showings.map((s, idx) => (
        <ShowingCard
          key={s.id}
          showing={s}
          showingIndex={idx}
          allShowings={showings}
          isExpanded={expandedId === s.id}
          onToggleExpand={() =>
            setExpandedId(expandedId === s.id ? null : s.id)
          }
          onChange={handleShowingChange}
          onDelete={(id) => {
            alert(`Delete show ${id}`);
            setShowings((prev) => prev.filter((item) => item.id !== id));
          }}
          language={args.language || "Vie"}
        />
      ))}

      <div className="mt-4 p-3 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-400 font-mono overflow-auto max-h-48">
        <div>Current Showings State:</div>
        <pre>{JSON.stringify(showings, null, 2)}</pre>
      </div>
    </div>
  );
};

export const InteractiveShowcase = {
  render: (args) => <InteractiveTemplate {...args} />,
  args: {
    language: "Vie",
  },
};

export const EnglishExpanded = {
  render: (args) => (
    <div className="bg-slate-950 p-6 rounded-xl max-w-4xl">
      <ShowingCard
        {...args}
        showing={{
          id: "show_eng_1",
          date: "2026-10-24",
          startTime: "09:00",
          endTime: "12:00",
          ticketTypes: [{ id: "et1", name: "General Admission" }],
        }}
        showingIndex={0}
        allShowings={[]}
        isExpanded={true}
        language="Eng"
      />
    </div>
  ),
  args: {},
};
