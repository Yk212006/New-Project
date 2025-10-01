import { useState } from 'react';
import MarkdownEditor from '../components/MarkdownEditor';

export default function NewPost() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('/api/posts', {
      method: 'POST',
      body: JSON.stringify({ title, content }),
      headers: {
        'Content-Type': 'application/json',
      }
    });
    // Redirect or show success message after saving
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 space-y-4">
      <input
        type="text"
        placeholder="Post Title"
        className="border p-2 w-full rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <MarkdownEditor value={content} onChange={setContent} />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button>
    </form>
  );
}
