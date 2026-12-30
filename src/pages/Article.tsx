import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Clock3, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { publishedArticles, upcomingTopics, pillarById } from "@/content/insights";
import { WHATSAPP_URL } from "@/lib/booking";
import { withBase } from "@/lib/media";
import { useSeo, SITE_URL } from "@/lib/seo";

/**
 * Article template. Renders only published articles; announced topics
 * show a professional "coming soon" state until Mahmoud approves the
 * draft and it moves into publishedArticles.
 */
const Article = () => {
  const { slug } = useParams();
  const article = publishedArticles.find((a) => a.slug === slug);
  const topic = upcomingTopics.find((t) => t.slug === slug);
  const heading = article?.title ?? topic?.title ?? "Article not found";
  const description =
    article?.description ??
    (topic
      ? `${topic.angle} A practical broadcast article from Mahmoud Orabi, Dubai — publishing soon on orabi.media Insights.`
      : "This article does not exist. Explore broadcast Insights on orabi.media.");

  useSeo({
    title: `${heading} | orabi.media Insights`,
    description,
    path: `/insights/${slug ?? ""}`,
    image: article?.image,
    type: "article",
    alternates: article?.alternateSlug ? [{ lang: article.lang === "ar" ? "en" : "ar", path: `/insights/${article.alternateSlug}` }, { lang: article.lang ?? "en", path: `/insights/${article.slug}` }] : undefined,
    jsonLd: article
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.description,
          image: `${SITE_URL}/${article.image}`,
          datePublished: article.publishedAt,
          author: { "@type": "Person", name: "Mahmoud Fathy Orabi", url: `${SITE_URL}/` },
          publisher: { "@type": "Person", name: "Mahmoud Fathy Orabi", url: `${SITE_URL}/` },
          mainEntityOfPage: `${SITE_URL}/insights/${article.slug}`,
          keywords: article.keyword,
        }
      : undefined,
  });

  const pillar = article ? pillarById(article.pillar) : topic ? pillarById(topic.pillar) : null;
  const serviceLabel = article?.serviceLabel ?? topic?.serviceLabel;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <article lang={article?.lang ?? "en"} dir={article?.lang === "ar" ? "rtl" : "ltr"} className="section-space site-container max-w-3xl">
          <Link to="/insights" className="inline-flex gap-2 items-center text-sm text-primary">
            <ArrowLeft size={16} /> All Insights
          </Link>
          {pillar && <p className="section-label mt-8 !mb-2">{pillar.label}</p>}
          {article?.alternateSlug && <Link to={`/insights/${article.alternateSlug}`} className="inline-flex gap-2 items-center mt-2 text-sm text-primary">{article.lang === "ar" ? "Read in English" : "اقرأ بالعربية"} <ArrowUpRight size={15} /></Link>}
          <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08]">{heading}</h1>
          {article && (
            <p className="mt-4 text-sm text-muted-foreground">
              By Mahmoud Orabi · Published {new Date(article.publishedAt + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })} · {article.readingMinutes} min read
            </p>
          )}
          {article ? (
            <>
              <figure className="mt-8">
                <img src={withBase(article.image)} alt={article.imageAlt} className="w-full aspect-[16/9] rounded-sm border border-border object-cover" />
                <figcaption className="mt-2 text-xs text-muted-foreground">{article.imageAlt}</figcaption>
              </figure>
              <div className="mt-8 space-y-8">
                {article.body.map((block, i) => (
                  <section key={i}>
                    {block.heading && <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-3">{block.heading}</h2>}
                    {block.paragraphs.map((paragraph, j) => (
                      <p key={j} className="text-silver leading-relaxed mb-4">{paragraph}</p>
                    ))}
                  </section>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-8 border border-border rounded-sm bg-card/50 p-6 sm:p-8">
              <p className="inline-flex items-center gap-2 text-primary text-sm font-medium">
                <Clock3 size={16} /> Coming soon
              </p>
              <p className="mt-3 text-silver leading-relaxed">
                {topic
                  ? `${topic.angle} This article is being prepared from real show experience and will be published here after review.`
                  : "This article does not exist yet. Explore the announced Insights topics instead."}
              </p>
            </div>
          )}
          <div className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-2xl font-semibold">Need this position on your next show?</h2>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {serviceLabel ? `${serviceLabel} is available to book in Dubai and across the Gulf. ` : ""}
              Competitive rates by position; I can also help arrange equipment or additional crew on request, by quotation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary">
                <MessageCircle size={18} /> Book on WhatsApp
              </a>
              <Link to="/#services" className="action-secondary">
                All services <ArrowUpRight size={16} />
              </Link>
              <Link to="/#rates" className="action-secondary">
                Competitive rates <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default Article;
