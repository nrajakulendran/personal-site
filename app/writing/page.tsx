import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = {
  title: "Writing · Nirusan Rajakulendran",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <main className="p-12 max-w-2xl mx-auto leading-relaxed">
      <Link href="/" className="text-muted underline">
        ← Home
      </Link>

      <h1 className="mt-8 text-4xl font-light tracking-tight">Writing</h1>

      <ul className="mt-10 space-y-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/writing/${post.slug}`} className="text-xl font-normal underline decoration-line underline-offset-4 hover:text-accent">
              {post.title}
            </Link>
            <p className="text-sm text-muted">{post.date}</p>
            <p className="mt-1">{post.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}