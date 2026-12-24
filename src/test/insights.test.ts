import { describe, expect, it } from "vitest";
import { pillars, publishedArticles, upcomingTopics } from "@/content/insights";
import { draftArticles } from "@/content/insights/drafts";
import { services } from "@/lib/booking";

describe("insights content", () => {
  it("has three pillars and twelve announced topics with unique slugs", () => {
    expect(pillars).toHaveLength(3);
    expect(upcomingTopics).toHaveLength(12);
    expect(new Set(upcomingTopics.map((t) => t.slug)).size).toBe(12);
  });

  it("links every topic to a real service position", () => {
    const ids = new Set(services.map((s) => s.id));
    for (const topic of upcomingTopics) expect(ids.has(topic.serviceId as never)).toBe(true);
  });

  it("keeps drafts unpublished until Mahmoud reviews them", () => {
    expect(draftArticles).toHaveLength(2);
    expect(publishedArticles.map((a) => a.slug)).toContain("evs-replay-operator-match-day");
    expect(draftArticles.every((d) => d.status === "draft")).toBe(true);
    const publishedSlugs = new Set(publishedArticles.map((a) => a.slug));
    for (const draft of draftArticles) expect(publishedSlugs.has(draft.slug)).toBe(false);
  });

  it("does not overclaim skills in drafts", () => {
    const text = JSON.stringify(draftArticles).toLowerCase();
    expect(text).not.toContain("broadcast engineer");
    expect(text).not.toMatch(/srt (expert|specialist|experience)/);
  });
});
