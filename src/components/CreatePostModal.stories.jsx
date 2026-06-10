import React, { useState } from "react";
import { CreatePostModal } from "./CreatePostModal";

export default {
  title: "components/CreatePostModal",
  component: CreatePostModal,
  tags: ["autodocs"],
  argTypes: {
    language: {
      control: { type: "select" },
      options: ["Vie", "Eng"],
    },
    onClose: { action: "closeClicked" },
    onSave: { action: "saveClicked" },
  },
};

export const Demo = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(true);
    return (
      <div className="p-8 bg-slate-950 min-h-[500px] flex flex-col items-center justify-start gap-4">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="px-4 py-2.5 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
        >
          Open Modal
        </button>
        <CreatePostModal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            args.onClose();
          }}
          onSave={(data) => {
            console.log("Saved Post Data:", data);
            args.onSave(data);
          }}
        />
      </div>
    );
  },
  args: {
    language: "Vie",
  },
};
