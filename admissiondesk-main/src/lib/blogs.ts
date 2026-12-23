import blogs from "@/data/blogs.json";

type BlogSubsection = {
  heading: string;
  body?: string;
  content?: string;
  list?: string[];
};

type BlogSection = {
  heading: string;
  body?: string;
  content?: string;
  subsections?: BlogSubsection[];
  list?: string[];
  extra?: string;
  table?: {
    title?: string;
    headers: string[];
    rows: string[][];
  };
  note?: string;
};

export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  tags: string[];
  intro: string;
  sections: BlogSection[];
  conclusion: string;
  heroImage?: string;
  heroAlt?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  pdfDownloadSlug?: string;
};

const typedBlogs = blogs as Blog[];

export function getAllBlogs() {
  return [...typedBlogs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getFeaturedBlog() {
  return getAllBlogs()[0];
}

export function getBlogBySlug(slug: string) {
  return typedBlogs.find((blog) => blog.slug === slug);
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}
