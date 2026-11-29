import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Writing · Nirusan Rajakulendran",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main className="p-12 max-w-2xl mx-auto leading-relaxed">
      <Link href="/" className="text-gray-500 underline">
        ← Home
      </Link>

      <h1 className="mt-8 text-4xl font-bold">Writing</h1>

      <ul className="mt-10 space-y-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} className="text-xl font-semibold underline">
              {post.title}
            </Link>
            <p className="text-sm text-gray-500">{post.date}</p>
            <p className="mt-1">{post.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}