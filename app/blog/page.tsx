import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageBanner } from "@/components/Sections";
import { formatPostDate, posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Home Care Resources & Blog",
  description: "Guides, tips, and insights to help Michigan families navigate home care with confidence.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <PageBanner title="Home Care *Resources*" text="Guides, tips, and insights to help Michigan families navigate home care with confidence." crumbs={[{ label: "Blog" }]} />

      <section className="section">
        <div className="wrap">
          <div className="bgrid">
            {sorted.map((p, k) => (
              <Reveal key={p.slug} delay={(k % 3) * 90}>
                <Link href={`/blog/${p.slug}`} className="bcard">
                  <span className="bcard__img">
                    <Image src={p.image} alt={p.title} fill quality={85} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px" />
                  </span>
                  <span className="bcard__body">
                    <span className="bcard__cat">{p.category}</span>
                    <h2>{p.title}</h2>
                    <p>{p.excerpt}</p>
                    <span className="bcard__foot">
                      <time dateTime={p.date}><Icon name="calendar" size={14} />{formatPostDate(p.date)}</time>
                      <span className="bcard__more">Read more <Icon name="arrow" size={15} /></span>
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Have Questions About *Home Care?*" text="Our care coordinators are here to help your family find the right path forward — at no cost and with no obligation." />
    </>
  );
}
