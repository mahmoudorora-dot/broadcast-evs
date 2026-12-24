import { Link } from "react-router-dom";
import { ArrowUpRight, Clock3 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { pillars, publishedArticles, upcomingTopics, pillarById } from "@/content/insights";
import { withBase } from "@/lib/media";

const InsightsSection = () => (
  <section id="insights" aria-label="Broadcast insights and articles" className="section-space site-container">
    <SectionHeading
      number="06"
      label="Insights"
      title="Notes from the broadcast desk."
      description="Practical articles on broadcast operations, the latest production technology and behind-the-scenes lessons from live events — written from real show experience in Dubai and the Gulf."
    />
    <div className="grid md:grid-cols-3 gap-5">
      {pillars.map((pillar) => (
        <article key={pillar.id} className="service-card !p-0 overflow-hidden">
          <img src={withBase(pillar.image)} alt={pillar.imageAlt} loading="lazy" className="h-44 w-full object-cover" />
          <div className="p-6 sm:p-7">
            <p className="section-label !mb-2">{pillar.label}</p>
            <h3 className="font-display text-2xl font-semibold">{pillar.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{pillar.description}</p>
          </div>
        </article>
      ))}
    </div>
    <div className="mt-8 border border-border rounded-sm bg-card/50">
      <p className="px-6 sm:px-7 pt-6 section-label !mb-1">
        {publishedArticles.length > 0 ? "Latest articles" : "First articles — coming soon"}
      </p>
      <ul>
        {(publishedArticles.length > 0
          ? publishedArticles.map((a) => ({ slug: a.slug, title: a.title, pillar: a.pillar, live: true }))
          : upcomingTopics.slice(0, 3).map((t) => ({ slug: t.slug, title: t.title, pillar: t.pillar, live: false }))
        ).map((item) => (
          <li key={item.slug} className="border-t border-border first:border-t-0">
            <Link to={`/insights/${item.slug}`} className="flex items-center justify-between gap-4 px-6 sm:px-7 py-5 hover:bg-primary/5 transition-colors">
              <span>
                <span className="block font-display text-lg sm:text-xl font-semibold">{item.title}</span>
                <span className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                  {pillarById(item.pillar).label}
                  {!item.live && <span className="inline-flex items-center gap-1 text-primary"><Clock3 size={12} /> Coming soon</span>}
                </span>
              </span>
              <ArrowUpRight size={18} className="shrink-0 text-primary" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <Link to="/insights" className="inline-flex gap-2 items-center mt-8 text-sm text-primary">
      Explore all Insights topics <ArrowUpRight size={16} />
    </Link>
  </section>
);

export default InsightsSection;
