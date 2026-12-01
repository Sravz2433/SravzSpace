import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReadingProgress } from "@/components/ReadingProgress";
import { articles, readingMinutes } from "@/data/articles";

type Params = { slug: string };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.intro,
    robots: a.status === "draft" ? { index: false, follow: false } : undefined,
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = articles.find((x) => x.slug === slug);
  if (!a) notFound();

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-[44rem] px-5 pb-28 pt-32 sm:px-8">
        <Link href="/#articles" className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-mute hover:text-electric">
          <ArrowLeft size={14} /> All writing
        </Link>

        {a.status === "draft" && (
          <p className="mt-8 rounded-md border border-dashed border-vermilion/60 p-3 font-mono text-xs leading-relaxed text-vermilion">
            DRAFT — this is an unpublished working draft, not a published article. Placeholders in [brackets] must be replaced before publishing.
          </p>
        )}

        <p className="label mt-10 text-electric">
          {a.category} · {readingMinutes(a)} min read
        </p>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.02] sm:text-6xl">{a.title}</h1>
        <p className="mt-6 font-serif text-2xl italic leading-snug text-mute">{a.intro}</p>

        <div className="mt-12 space-y-6">
          {a.body.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="pt-6 font-serif text-3xl font-medium text-ivory">{b.text}</h2>
            ) : b.type === "quote" ? (
              <blockquote key={i} className="my-10 border-l-2 border-vermilion pl-6 font-serif text-3xl italic leading-snug text-ivory sm:text-4xl">{b.text}</blockquote>
            ) : (
              <p key={i} className={`text-[1.1rem] leading-[1.85] text-ivory/85 ${b.text.startsWith("[") ? "placeholder-text" : ""}`}>{b.text}</p>
            ),
          )}
        </div>
      </article>
    </>
  );
}
