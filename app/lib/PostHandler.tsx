// lib/posts.ts (no "use client" — this file only ever runs on the server)
import fs from "fs";
import path from "path";
import matter from "gray-matter";
console.log(process.cwd(), "Hello");
const postsDir = path.join(process.cwd(), "/app/Blog/Posts");

export function GetAllPosts() {
  const files = fs.readdirSync(postsDir).filter(f => f.endsWith(".md"));

  return files.map(
    (file) => {
    const raw = fs.readFileSync(path.join(postsDir, file), "utf-8");
    const { data, content } = matter(raw);
    return {
      slug: file.replace(/\.md$/, ""),
      title: data.title ?? file,
      date: data.date,
      content,
    };
  });
}