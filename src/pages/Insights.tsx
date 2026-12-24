import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import { pillars, publishedArticles, upcomingTopics, pillarById } from "@/content/insights";
import { WHATSAPP_URL } from "@/lib/booking";
import { withBase } from "@/lib/media";
import { useSeo, SITE_URL } from "@/lib/seo";

const Insights = () => {
  useSeo({
    title: "Broadcast Insights — EVS, Streaming & Live Production Notes | orabi.media",
    description:
      "Practical broadcast articles from Dubai: EVS replay operation, NDI vs SDI, AV-over-IP, CG and teleprompter work, and behind-the-scenes lessons from live events in the UAE and Gulf.",
    path: "/insights",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Broadcast Insights — orabi.media",
      url: `${SITE_URL}/insights`,
      author: { "@type": "Person", name: "Mahmoud Fathy Orabi", url: `${SITE_URL}/` },
      about: ["EVS replay operation", "Live streaming", "Broadcast installation", "CG and teleprompter operation", "AV-over-IP"],
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <section className="section-space site-container" aria-label="Broadcast insights">
          <SectionHeading
            number="06"
            label="Insights"
            title="Notes from the broadcast desk."
            description="One practical article a week on broadcast operations, the latest production technology and live-event lessons — from real show experience, not press releases. New articles are published here first."
          />
          <div className="grid md:grid-cols-3 gap-5">
            {pillars.map((pillar) => (
              <article key={pillar.id} className="service-card !p-0 overflow-hidden">
                <img src={withBase(pillar.image)} alt={pillar.imageAlt} loading="lazy" className="h-44 w-full object-cover" />
                <div className="p-6 sm:p-7">
                  <p className="section-label !mb-2">{pillar.label}</p>
                  <h2 className="font-display text-2xl font-semibold">{pillar.title}</h2>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>

          {publishedArticles.length > 0 && (
            <div className="mt-12">
              <h2 className="font-display text-3xl font-semibold mb-6">Latest articles</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {publishedArticles.map((article) => (
                  <article key={article.slug} className="service-card !p-0 overflow-hidden">
                    <img src={withBase(article.image)} alt={article.imageAlt} loading="lazy" className="h-48 w-full object-cover" />
                    <div className="p-6 sm:p-7">
                      <p className="section-label !mb-2">{pillarById(article.pillar).label}</p>
                      <h3 className="font-display text-2xl font-semibold">
                        <Link to={`/insights/${article.slug}`} className="hover:text-primary">{article.title}</Link>
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{article.description}</p>
                      <Link to={`/insights/${article.slug}`} className="inline-flex gap-2 items-center mt-5 text-sm text-primary">
                        Read article <ArrowUpRight size={16} />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 border border-border rounded-sm bg-card/50">
            <p className="px-6 sm:px-7 pt-6 section-label !mb-1">Coming soon — first season topics</p>
            <ul>
              {upcomingTopics
                .filter((topic) => !publishedArticles.some((a) => a.slug === topic.slug))
                .map((topic) => (
                  <li key={topic.slug} className="border-t border-border first:border-t-0">
                    <div className="flex items-center justify-between gap-4 px-6 sm:px-7 py-5">
                      <span>
                        <span className="block font-display text-lg sm:text-xl font-semibold">{topic.title}</span>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          {pillarById(topic.pillar).label} · {topic.angle}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-primary">
                        <Clock3 size={13} /> Coming soon
                      </span>
                    </div>
                  </li>
                ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="action-primary">
              <MessageCircle size={18} /> Book a position on WhatsApp
            </a>
            <Link to="/#rates" className="action-secondary">
              See rates by position <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Insights;
