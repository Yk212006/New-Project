// pages/new.js
import { useState } from 'react';
import MarkdownEditor from '../components/MarkdownEditor';

export default function NewPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ title, content }),
    });
    window.location.href = '/'; // Redirect after creation
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="border p-2 w-full"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <MarkdownEditor value={content} onChange={setContent} />
      <button type="submit">Publish</button>
    </form>
  );
}
