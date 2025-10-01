import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function MarkdownEditor({ value, onChange }) {
  return (
    <div className="w-full flex gap-4">
      <textarea
        className="border w-1/2 rounded p-2"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
      <div className="border w-1/2 p-2 prose bg-gray-50">
        <ReactMarkdown>{value}</ReactMarkdown>
      </div>
    </div>
  );
}
