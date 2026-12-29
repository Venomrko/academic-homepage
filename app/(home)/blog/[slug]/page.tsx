import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArticleReader } from '@/components/article-reader';
import { ConceptStamp } from '@/components/concept-stamp';
import { blog } from '@/lib/source';
import { formatDate } from '@/lib/format';
import { getMDXComponents } from '@/components/mdx';
import { pageMetadata } from '@/lib/site-metadata';

export function generateStaticParams() { return blog.getPages().map((page) => ({ slug: page.slugs[0] })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = blog.getPage([slug]);
  if (!page) notFound();
  return pageMetadata({
    path: page.url,
    title: page.data.title,
    description: page.data.description,
    type: 'article',
    publishedTime: page.data.date,
    modifiedTime: page.data.updated ?? page.data.date,
    imagePath: null,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = blog.getPage([slug]);
  if (!page) notFound();
  const MDX = page.data.body;
  const isLife = page.data.section === 'life';
  const listUrl = isLife ? '/blog/life' : '/blog';
  const sectionPosts = [...blog.getPages()]
    .filter((post) => post.data.section === page.data.section)
    .sort((a, b) => isLife
      ? (a.data.journeyDate ?? a.data.date).localeCompare(b.data.journeyDate ?? b.data.date)
        || a.data.date.localeCompare(b.data.date)
        || a.data.title.localeCompare(b.data.title)
      : (a.data.latestConferenceDate ?? a.data.date).localeCompare(b.data.latestConferenceDate ?? b.data.date)
        || a.data.date.localeCompare(b.data.date)
        || a.data.title.localeCompare(b.data.title));
  const currentIndex = sectionPosts.findIndex((post) => post.slugs[0] === slug);
  const previousPost = currentIndex > 0 ? sectionPosts[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < sectionPosts.length - 1 ? sectionPosts[currentIndex + 1] : null;

  return <main id="main-content" className="site-container inner-page article-page">
    <Link href={listUrl} className="back-link">
      <ArrowLeft size={15} aria-hidden="true" /> {isLife ? 'Personal essays' : 'All notes'}
    </Link>
    <header className="article-heading">
      <div className="article-heading-wrapper">
        <div className="article-heading-main">
          <div className="eyebrow" lang={page.data.lang}>{page.data.category}</div>
          <h1 lang={page.data.lang}>{page.data.title}</h1>
          <p className="article-description" lang={page.data.lang}>{page.data.description}</p>
        </div>
        <div className="article-heading-stamp" aria-hidden="true">
          <ConceptStamp slug={slug} size="lg" shape={isLife ? 'postage' : 'card'} />
        </div>
      </div>
      <div className="article-meta">
        <time dateTime={page.data.date} title="Date written">
          {page.data.journeyDate && 'Written '}{formatDate(page.data.date, 'long')}
        </time>
        <span className="meta-dot">·</span>
        <span>{page.data.readingTime} read</span>
      </div>
    </header>
    <ArticleReader items={page.data.toc} readingTime={page.data.readingTime}>
      <article className="prose article-body" lang={page.data.lang}>
        <MDX components={getMDXComponents()} />
      </article>
      <div className="article-end">
        {(previousPost || nextPost) && (
          <nav className="article-pager" aria-label={isLife ? 'More personal essays' : 'More notes'}>
            {previousPost ? (
              <Link href={previousPost.url} className="article-pager-link article-pager-prev">
                <span className="article-pager-eyebrow">
                  <ArrowLeft size={13} aria-hidden="true" /> Previous
                </span>
                <span className="article-pager-title" lang={previousPost.data.lang}>
                  {previousPost.data.title}
                </span>
                <span className="article-pager-meta">
                  {isLife ? formatDate(previousPost.data.journeyDate ?? previousPost.data.date) : (previousPost.data.cardLabel ?? previousPost.data.category)}
                </span>
              </Link>
            ) : <span className="article-pager-spacer" aria-hidden="true" />}
            {nextPost ? (
              <Link href={nextPost.url} className="article-pager-link article-pager-next">
                <span className="article-pager-eyebrow">
                  Next <ArrowRight size={13} aria-hidden="true" />
                </span>
                <span className="article-pager-title" lang={nextPost.data.lang}>
                  {nextPost.data.title}
                </span>
                <span className="article-pager-meta">
                  {isLife ? formatDate(nextPost.data.journeyDate ?? nextPost.data.date) : (nextPost.data.cardLabel ?? nextPost.data.category)}
                </span>
              </Link>
            ) : <span className="article-pager-spacer" aria-hidden="true" />}
          </nav>
        )}
        <Link href={listUrl} className="text-link">
          <ArrowLeft size={15} aria-hidden="true" /> {isLife ? 'Back to personal essays' : 'Back to the notes'}
        </Link>
      </div>
    </ArticleReader>
  </main>;
}
