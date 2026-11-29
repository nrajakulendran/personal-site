import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

// Build a page for every post file ahead of time
export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

// Tab title for each post
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return { title: `${post.title} · Nirusan Rajakulendran` };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return (
    <main className="p-12 max-w-2xl mx-auto leading-relaxed">
      <Link href="/writing" className="text-gray-500 underline">
        ← Writing
      </Link>

      <h1 className="mt-8 text-4xl font-bold">{post.title}</h1>
      <p className="mt-2 text-sm text-gray-500">{post.date}</p>

      <article
        className="prose dark:prose-invert mt-10"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </main>
  );
}