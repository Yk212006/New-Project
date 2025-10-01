// pages/posts/[id].js
import { useRouter } from 'next/router';
import ReactMarkdown from 'react-markdown';
import { useEffect, useState } from 'react';

export default function PostPage() {
  const { query } = useRouter();
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (query.id) {
      fetch(`/api/posts?id=${query.id}`)
        .then(res => res.json())
        .then(data => setPost(data.data));
    }
  }, [query.id]);

  if (!post) return <div>Loading...</div>;
  return (
    <div>
      <h1>{post.title}</h1>
      <ReactMarkdown>{post.content}</ReactMarkdown>
      {/* Comments and interactions go here */}
    </div>
  );
}
