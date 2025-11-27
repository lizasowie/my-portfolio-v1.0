"use client";

import { useParams } from 'next/navigation';

export default function PostPage() {
  const params = useParams(); // get the dynamic route param
  const { postId } = params;

  // Example static posts (later we can load Markdown or DB)
  const posts = [
    { id: "1", title: "Soccer", content: "My 10+ year journey playing soccer in seven different clubs." },
    { id: "2", title: "Videography & Gaming", content: "Cutting videos about gaming and vacation for fun." },
    { id: "3", title: "Aviation", content: "Passionate about aviation and flying." },
  ];

  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return <h1 className="text-center text-2xl mt-20">Nothing is here yet.</h1>;
  }

  return (
<div className="min-h-screen bg-gradient-to-b from-purple-50 to-white text-gray-800 p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">{post.title}</h1>
      <p className="text-lg">{post.content}</p>
    </div>
  );
}
