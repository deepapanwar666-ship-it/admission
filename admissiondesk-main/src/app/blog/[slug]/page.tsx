import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrochureDownloadForm } from "@/components/BrochureDownloadForm";
import { MarkdownText } from "@/components/MarkdownText";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  formatBlogDate,
  getAllBlogs,
  getBlogBySlug,
} from "@/lib/blogs";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBlogs().map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical: `/blog/${blog.slug}` },
  };
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = getAllBlogs()
    .filter((item) => item.slug !== blog.slug)
    .slice(0, 3);

  return (
    <>
      <Header />

      <main className="flex-1">
        <article>
          {/* =========================
              BLOG HEADER
          ========================== */}
          <header className="border-b border-[color:var(--rule-soft)] bg-[color:var(--parchment)]">
            <div className="container-x py-14 md:py-20">
              <Link
                href="/blog"
                className="text-sm font-semibold text-[color:var(--muted)] hover:text-[color:var(--forest-deep)]"
              >
                Back to blog
              </Link>

              <div className="mt-10 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 text-sm text-[color:var(--muted)]">
                  <span className="tag bg-white/70">
                    {blog.category}
                  </span>

                  <span>{formatBlogDate(blog.date)}</span>

                  <span aria-hidden>•</span>

                  <span>{blog.readTime}</span>
                </div>

                <h1 className="mt-6 font-display text-5xl leading-tight text-[color:var(--forest-deep)] md:text-7xl">
                  {blog.title}
                </h1>

                <p className="mt-6 max-w-3xl text-xl leading-9 text-[color:var(--ink-soft)]">
                  {blog.excerpt}
                </p>

                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--gold-deep)]">
                  By {blog.author}
                </p>
              </div>

              <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-lg border border-[color:var(--rule-soft)] bg-[color:var(--cream)] shadow-[var(--shadow-card)] md:aspect-[21/9]">
                <Image
                  src={blog.heroImage ?? "/image.png"}
                  alt={
                    blog.heroAlt ??
                    "Admission Desk admission guidance and college counselling"
                  }
                  fill
                  priority
                  sizes="(min-width: 1024px) 1120px, 100vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </header>

          {/* =========================
              BLOG CONTENT + SIDEBAR
          ========================== */}
          <div className="container-x grid grid-cols-1 gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_300px]">
            <div className="max-w-3xl">

              {/* Intro */}
              <p className="dropcap text-lg leading-8 text-[color:var(--ink-soft)]">
                <MarkdownText text={blog.intro} />
              </p>

              {/* =========================
                  PDF DOWNLOAD
              ========================== */}
              {blog.pdfUrl && (
                <div className="mt-8 rounded-lg border border-[color:var(--rule-soft)] bg-[color:var(--parchment)] p-6 shadow-[var(--shadow-card)]">
                  <p className="eyebrow">Free Download</p>

                  <h2 className="mt-3 font-display text-2xl text-[color:var(--forest-deep)]">
                    {blog.title}
                  </h2>

                  <p className="mt-3 leading-7 text-[color:var(--ink-soft)]">
                    Share your details to get the free brochure delivered as a download.
                  </p>

                  <BrochureDownloadForm
                    pdfUrl={blog.pdfUrl}
                    pdfLabel={blog.pdfLabel}
                    pdfDownloadSlug={blog.pdfDownloadSlug}
                    sourceTitle={blog.title}
                  />
                </div>
              )}

              {/* =========================
                  BLOG SECTIONS
              ========================== */}
              <div className="mt-10 space-y-10">
                {blog.sections.map((section, sectionIndex) => (
                  <section
                    key={`${section.heading}-${sectionIndex}`}
                  >
                    {/* Section Heading */}
                    <h2 className="font-display text-3xl leading-tight text-[color:var(--forest-deep)] md:text-4xl">
                      {section.heading}
                    </h2>

                    {/* Section Content */}
                    {section.content &&
                      section.content
                        .split("\n\n")
                        .map((paragraph, i) => (
                          <p
                            key={i}
                            className="mt-4 text-lg leading-8 text-[color:var(--ink-soft)]"
                          >
                            <MarkdownText text={paragraph} />
                          </p>
                        ))}

                    {/* Backward Compatibility: Section Body */}
                    {!section.content &&
                      section.body &&
                      section.body
                        .split("\n\n")
                        .map((paragraph, i) => (
                          <p
                            key={i}
                            className="mt-4 text-lg leading-8 text-[color:var(--ink-soft)]"
                          >
                            <MarkdownText text={paragraph} />
                          </p>
                        ))}

                    {/* Section List */}
                    {section.list &&
                      section.list.length > 0 && (
                        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-8 text-[color:var(--ink-soft)]">
                          {section.list.map((item, i) => (
                            <li key={i}><MarkdownText text={item} /></li>
                          ))}
                        </ul>
                      )}

                    {/* =========================
                        SUBSECTIONS
                    ========================== */}
                    {section.subsections &&
                      section.subsections.length > 0 && (
                        <div className="mt-6 space-y-7">
                          {section.subsections.map(
                            (subsection, subsectionIndex) => (
                              <div
                                key={`${subsection.heading}-${subsectionIndex}`}
                                className="border-l-4 border-[color:var(--gold)] pl-5"
                              >
                                {/* Subsection Heading */}
                                <h3 className="font-display text-2xl leading-tight text-[color:var(--forest-deep)]">
                                  {subsection.heading}
                                </h3>

                                {/* Subsection Content */}
                                {subsection.content &&
                                  subsection.content
                                    .split("\n\n")
                                    .map((paragraph, i) => (
                                      <p
                                        key={i}
                                        className="mt-3 text-lg leading-8 text-[color:var(--ink-soft)]"
                                      >
                                        <MarkdownText text={paragraph} />
                                      </p>
                                    ))}

                                {/* Backward Compatibility: Subsection Body */}
                                {!subsection.content &&
                                  subsection.body &&
                                  subsection.body
                                    .split("\n\n")
                                    .map((paragraph, i) => (
                                      <p
                                        key={i}
                                        className="mt-3 text-lg leading-8 text-[color:var(--ink-soft)]"
                                      >
                                        <MarkdownText text={paragraph} />
                                      </p>
                                    ))}

                                {/* Subsection List */}
                                {subsection.list &&
                                  subsection.list.length > 0 && (
                                    <ul className="mt-3 list-disc space-y-2 pl-6 text-lg leading-8 text-[color:var(--ink-soft)]">
                                      {subsection.list.map(
                                        (item, i) => (
                                          <li key={i}>
                                            <MarkdownText text={item} />
                                          </li>
                                        )
                                      )}
                                    </ul>
                                  )}
                              </div>
                            )
                          )}
                        </div>
                      )}

                    {/* =========================
                        EXTRA INFORMATION
                    ========================== */}
                    {section.extra && (
                      <p className="mt-4 text-lg leading-8 text-[color:var(--ink-soft)]">
                        <MarkdownText text={section.extra} />
                      </p>
                    )}

                    {/* =========================
                        TABLE
                    ========================== */}
                    {section.table && (
                      <div className="mt-6 overflow-x-auto rounded-lg border border-[color:var(--rule-soft)]">
                        {section.table.title && (
                          <div className="bg-[color:var(--parchment)] px-4 py-3 font-display text-xl font-semibold text-[color:var(--forest-deep)]">
                            {section.table.title}
                          </div>
                        )}

                        <table className="w-full min-w-[520px] border-collapse text-left text-lg">
                          <thead>
                            <tr className="bg-[color:var(--parchment)]">
                              {section.table.headers.map(
                                (header, i) => (
                                  <th
                                    key={i}
                                    className="border-t border-[color:var(--rule-soft)] px-4 py-3 font-semibold text-[color:var(--forest-deep)]"
                                  >
                                    <MarkdownText text={header} />
                                  </th>
                                )
                              )}
                            </tr>
                          </thead>

                          <tbody>
                            {section.table.rows.map(
                              (row, i) => (
                                <tr
                                  key={i}
                                  className="border-t border-[color:var(--rule-soft)]"
                                >
                                  {row.map((cell, j) => (
                                    <td
                                      key={j}
                                      className="px-4 py-3 text-[color:var(--ink-soft)]"
                                    >
                                      <MarkdownText text={cell} />
                                    </td>
                                  ))}
                                </tr>
                              )
                            )}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* =========================
                        NOTES
                    ========================== */}
                    {section.note && (
                      <p className="mt-4 text-sm italic leading-7 text-[color:var(--muted)]">
                        <MarkdownText text={section.note} />
                      </p>
                    )}
                  </section>
                ))}
              </div>

              {/* =========================
                  FINAL THOUGHT
              ========================== */}
              <div className="mt-12 rounded-lg border border-[color:var(--rule-soft)] bg-[color:var(--cream)] p-7 shadow-[var(--shadow-card)]">
                <p className="eyebrow">Final Thought</p>

                <p className="mt-4 text-lg leading-8 text-[color:var(--ink-soft)]">
                  <MarkdownText text={blog.conclusion} />
                </p>
              </div>
            </div>

            {/* =========================
                SIDEBAR
            ========================== */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-[color:var(--rule-soft)] bg-[color:var(--cream)] p-6 shadow-[var(--shadow-card)]">
                <h2 className="font-display text-2xl text-[color:var(--forest-deep)]">
                  Article Details
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="font-semibold text-[color:var(--forest-deep)]">
                      Category
                    </dt>

                    <dd className="mt-1 text-[color:var(--ink-soft)]">
                      {blog.category}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-semibold text-[color:var(--forest-deep)]">
                      Published
                    </dt>

                    <dd className="mt-1 text-[color:var(--ink-soft)]">
                      {formatBlogDate(blog.date)}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-semibold text-[color:var(--forest-deep)]">
                      Tags
                    </dt>

                    <dd className="mt-2 flex flex-wrap gap-2">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="tag"
                        >
                          {tag}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <Link
                  href="/contact-us"
                  className="btn-primary mt-7 w-full"
                >
                  Talk to a counsellor
                </Link>
              </div>
            </aside>
          </div>
        </article>

        {/* =========================
            RELATED BLOGS
        ========================== */}
        <section className="section-light py-12 md:py-16">
          <div className="container-x">
            <div className="flex items-end justify-between gap-5">
              <div>
                <p className="eyebrow">Keep Reading</p>

                <h2 className="mt-4 font-display text-4xl text-[color:var(--forest-deep)]">
                  Related guides
                </h2>
              </div>

              <Link
                href="/blog"
                className="hidden text-sm font-semibold text-[color:var(--forest)] hover:text-[color:var(--forest-deep)] md:inline"
              >
                View all articles
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {relatedBlogs.map((relatedBlog) => (
                <Link
                  key={relatedBlog.slug}
                  href={`/blog/${relatedBlog.slug}`}
                  className="group rounded-lg border border-[color:var(--rule-soft)] bg-[color:var(--cream)] p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-float)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--muted)]">
                    {relatedBlog.category}
                  </p>

                  <h3 className="mt-4 font-display text-2xl leading-tight text-[color:var(--forest-deep)]">
                    {relatedBlog.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-[color:var(--ink-soft)]">
                    {relatedBlog.excerpt}
                  </p>

                  <p className="mt-5 text-sm font-semibold text-[color:var(--forest)] transition group-hover:translate-x-1">
                    Read article -&gt;
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

