import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import CopyLink from "@/components/CopyLink";
import { Icon } from "@/components/Icon";
import { ArrowBtn } from "@/components/SectionHead";
import { AsideCard, CtaBand, PageBanner, SideNav } from "@/components/Sections";
import { formatPostDate, postBySlug, posts } from "@/lib/blog";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) return {};
  return {
    title: p.seoTitle,
    description: p.description,
    keywords: p.tags,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.seoTitle,
      description: p.description,
      publishedTime: p.date,
      authors: [p.author],
      tags: p.tags,
      images: [{ url: p.image, width: p.imageSize?.[0] ?? 1200, height: p.imageSize?.[1] ?? 630, alt: p.imageAlt ?? p.title }],
    },
    twitter: { card: "summary_large_image", title: p.seoTitle, description: p.description, images: [p.image] },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = postBySlug(slug);
  if (!p) notFound();

  const url = `${site.url}/blog/${p.slug}`;
  const [imgW, imgH] = p.imageSize ?? [1200, 630];
  const enc = encodeURIComponent;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    image: `${site.url}${p.image}`,
    datePublished: p.date,
    author: { "@type": "Organization", name: p.author },
    publisher: { "@type": "Organization", name: site.legalName, logo: { "@type": "ImageObject", url: `${site.url}${site.img.logo}` } },
    mainEntityOfPage: url,
    keywords: p.tags.join(", "),
  };
  const faqLd = p.faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }
    : null;

  return (
    <>
      <PageBanner title={p.title} text={p.excerpt} crumbs={[{ label: "Blog", href: "/blog" }, { label: p.category }]} />

      <section className="section">
        <div className="wrap prose-wrap">
          <article className="prose post">
            <div className="post__meta">
              <span className="post__cat">{p.category}</span>
              <time dateTime={p.date}><Icon name="calendar" size={14} />{formatPostDate(p.date)}</time>
              <span><Icon name="user" size={14} />By {p.author}</span>
            </div>
            <figure className="post__hero">
              <Image src={p.image} alt={p.imageAlt ?? p.title} width={imgW} height={imgH} priority quality={90} sizes="(max-width: 980px) 100vw, 760px" />
              {p.imageCaption && <figcaption>{p.imageCaption}</figcaption>}
            </figure>

            <div className="post__body" dangerouslySetInnerHTML={{ __html: p.html }} />

            <div className="post__tags">
              {p.tags.map((t) => <span key={t}>{t}</span>)}
            </div>

            <div className="share">
              <span className="share__label">Share this article</span>
              <a className="share__btn" href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook"><Icon name="facebook" size={16} />Facebook</a>
              <a className="share__btn" href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Share on Instagram"><Icon name="instagram" size={16} />Instagram</a>
              <a className="share__btn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}&title=${enc(p.seoTitle)}&summary=${enc(p.description)}`} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn"><Icon name="linkedin" size={16} />LinkedIn</a>
              <CopyLink url={url} />
            </div>

            <ArrowBtn href="/blog" variant="outline">More articles</ArrowBtn>
          </article>

          <div className="sidebar">
            <SideNav title="Latest Articles" current={`/blog/${p.slug}`} items={[...posts].sort((a, b) => b.date.localeCompare(a.date)).map((x) => ({ label: x.title, href: `/blog/${x.slug}` }))} />
            <AsideCard />
          </div>
        </div>
      </section>

      <CtaBand title="Careland Home Care Is *Here To Help*" text="We accept Medicaid, MI Choice Waiver, and private pay — so more families can access the care they deserve." />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
    </>
  );
}
