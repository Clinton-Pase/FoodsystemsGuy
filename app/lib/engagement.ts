
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const engagementsDirectory = path.join(
  process.cwd(),
  "content/engagements"
);

export type Engagement = {
  slug: string;
  title: string;
  event: string;
  date: string;
  year: string;
  category: string;
  role: string;
  location: string;
  organiser: string;
  description: string;
  image: string;
  gallery: {
    image: string;
    caption?: string;
  }[];
  mediaUrl: string;
  featured: boolean;
  content: string;
};

export function getAllEngagements(): Engagement[] {
  if (!fs.existsSync(engagementsDirectory)) {
    return [];
  }

  const files = fs
    .readdirSync(engagementsDirectory)
    .filter((file) => file.endsWith(".md"));

  const engagements = files.map((file) => {
    const slug = file.replace(/\.md$/, "");

    const fileContent = fs.readFileSync(
      path.join(engagementsDirectory, file),
      "utf8"
    );

    const { data, content } = matter(fileContent);

    const parsedDate = data.date
      ? new Date(data.date)
      : null;

    const date =
      parsedDate && !isNaN(parsedDate.getTime())
        ? parsedDate.toISOString()
        : "";

    return {
      slug,
      title: data.title || "",
      event: data.event || "",
      date,
      year: date ? date.slice(0, 4) : "",
      category: data.category || "",
      role: data.role || "",
      location: data.location || "",
      organiser: data.organiser || "",
      description: data.description || "",
      image: data.image || "",
      gallery: Array.isArray(data.gallery)
        ? data.gallery
        : [],
      mediaUrl: data.mediaUrl || "",
      featured: data.featured === true,
      content,
    };
  });

  return engagements.sort(
    (a, b) =>
      (Date.parse(b.date) || 0) -
      (Date.parse(a.date) || 0)
  );
}

export function getEngagementBySlug(slug: string) {
  return getAllEngagements().find(
    (event) => event.slug === slug
  );
}

export function getEngagementYears(): string[] {
  return [
    ...new Set(
      getAllEngagements()
        .map((event) => event.year)
        .filter(Boolean)
    ),
  ].sort((a, b) => Number(b) - Number(a));
}
