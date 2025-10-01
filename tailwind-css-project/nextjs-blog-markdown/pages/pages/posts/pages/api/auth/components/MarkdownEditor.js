import React from 'react';
import ReactMarkdown from 'react-markdown';

export default function MarkdownEditor({ value, onChange }) {
  return (
    <div className="flex gap-4 w-full">
      <textarea
        className="border p-2 w-1/2 rounded"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your post content in Markdown..."
      />
      <div className="border p-4 w-1/2 rounded prose bg-gray-50 overflow-auto max-h-[500px]">
        <ReactMarkdown>{value}</ReactMarkdown>
      </div>
    </div>
  );
}
