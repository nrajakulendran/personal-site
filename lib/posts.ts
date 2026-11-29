import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";

// Where the post files live
const postsFolder = path.join(process.cwd(), "posts");

// The shape of a post in the list
export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  summary: string;
};

// Read every post's info, newest first
export function getAllPosts(): PostSummary[] {
  const fileNames = fs.readdirSync(postsFolder).filter((name) => name.endsWith(".md"));

  const posts = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, "");
    const fileText = fs.readFileSync(path.join(postsFolder, fileName), "utf8");
    const { data } = matter(fileText);
    return { slug, title: data.title, date: data.date, summary: data.summary };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

// Read one post in full, or return null if it doesn't exist
export async function getPost(slug: string) {
  const filePath = path.join(postsFolder, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const fileText = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(fileText);
  const processed = await remark().use(html).process(content);

  return {
    title: data.title as string,
    date: data.date as string,
    contentHtml: processed.toString(),
  };
}