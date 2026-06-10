import React, { useState } from 'react';
import { FilterDropdown } from './FilterDropdown';

export default {
  title: 'Components/FilterDropdown',
  component: FilterDropdown,
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'optionSelected' },
  },
};

const mockOptions = [
  { label: 'Tất cả', value: 'all' },
  { label: 'Chưa trả lời', value: 'unreplied' },
  { label: 'Đã trả lời', value: 'replied' },
  { label: 'Đã ẩn', value: 'hidden' },
];

const Template = (args) => {
  const [val, setVal] = useState(args.value || 'all');
  return (
    <div className="p-10 bg-slate-950 min-h-[300px] flex items-start justify-center">
      <FilterDropdown
        {...args}
        value={val}
        onChange={(v) => {
          setVal(v);
          args.onChange(v);
        }}
      />
    </div>
  );
};

export const Default = {
  render: Template,
  args: {
    label: 'Bộ lọc',
    options: mockOptions,
    value: 'all',
    minWidth: '140px',
  },
};

export const CustomWidth = {
  render: Template,
  args: {
    label: 'Đối tượng',
    options: [
      { label: 'Tất cả', value: 'all' },
      { label: 'Thành viên', value: 'members' },
      { label: 'Không phải thành viên', value: 'non-members' },
    ],
    value: 'all',
    minWidth: '180px',
  },
};
