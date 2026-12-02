import fs from "fs";
import path from "path";
import matter from "gray-matter";

const articlesDirectory = path.join(
  process.cwd(),
  "content/articles"
);

export type Article = {
  slug: string;
  title: string;
  author: string;
  category: string;
  description: string;
  date: string;
  readTime: string;
  image: string;
  content: string;
};

export function getAllArticles(): Article[] {
  if (!fs.existsSync(articlesDirectory)) {
    return [];
  }

  const files = fs
    .readdirSync(articlesDirectory)
    .filter((file) => file.endsWith(".md"));

  const articles = files.map((file) => {
    const slug = file.replace(/\.md$/, "");

    const filePath = path.join(
      articlesDirectory,
      file
    );

    const fileContent = fs.readFileSync(
      filePath,
      "utf8"
    );

    const { data, content } = matter(fileContent);

    return {
      slug,
      title: data.title || "",
      author: data.author || "Michael Akinsete",
      category: data.category || "",
      description: data.description || "",
      date: data.date
        ? new Date(data.date).toISOString()
        : "",
      readTime: data.readTime || "",
      image: data.image || "",
      content,
    };
  });

  return articles.sort(
    (a, b) =>
      (Date.parse(b.date) || 0) -
      (Date.parse(a.date) || 0)
  );
}

export function getArticleBySlug(slug: string) {
  return getAllArticles().find(
    (article) => article.slug === slug
  );
}