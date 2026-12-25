/**
 * DRAFT articles — for Mahmoud's review only. (Week 1 EVS article published 2026-12-25 with his approval.)
 * This file is intentionally NOT imported by the app, so no draft body
 * is published on orabi.media. To publish: Mahmoud reviews/edits, then
 * move the article into `publishedArticles` in ../insights.ts with a
 * publishedAt date.
 */
import type { Article } from "../insights";

export type DraftArticle = Omit<Article, "publishedAt"> & { status: "draft" };

export const draftArticles: DraftArticle[] = [
  {
    status: "draft",
    slug: "ndi-vs-sdi-live-events",
    title: "NDI vs SDI: What Event Producers Need to Know in 2027",
    description:
      "SDI or NDI for your next live event in the UAE? A practical comparison of reliability, cabling, cost and flexibility from a broadcast operations perspective.",
    pillar: "technology",
    keyword: "NDI vs SDI live events",
    serviceId: "routing",
    serviceLabel: "Signal Routing & Fault Isolation",
    image: "images/gallery-server-room.jpg",
    imageAlt: "Broadcast signal routing equipment in a production facility",
    readingMinutes: 5,
    body: [
      {
        paragraphs: [
          "Every live production in the UAE now faces the same question at the planning stage: do we run this show on SDI, on NDI, or on a mix of both? There is no single right answer — but there is a right answer for your venue, your budget and your risk tolerance. Here is how I look at it from the operations desk.",
        ],
      },
      {
        heading: "SDI: the dependable backbone",
        paragraphs: [
          "SDI over coax or fibre is still the backbone of serious live production for a reason: it is deterministic. A cable carries one signal, with known latency, and fault isolation is physical and fast — if a feed dies, you trace a path, swap a converter, and you are back. For world championships and large OB productions, that predictability is worth every metre of cable.",
          "The cost is infrastructure: distribution amplifiers, converters, matrix routing and long cable runs, all installed and tested before the show. That installation work is exactly where experienced rigging pays for itself.",
        ],
      },
      {
        heading: "NDI: flexibility over the network",
        paragraphs: [
          "NDI moves video over standard IP networks, which makes it attractive for conferences, studios and hybrid events: fewer dedicated cables, easy routing in software, and simple integration with tools like vMix and OBS. For a corporate stage with screens, playback and a stream, NDI can cut setup time significantly.",
          "The trade-off is that your network becomes part of the broadcast chain. Switch capacity, bandwidth per stream and network configuration all matter, and a poorly planned network shows up on air as stutter or dropped feeds. NDI rewards good network discipline and punishes shortcuts.",
        ],
      },
      {
        heading: "The practical answer for most events",
        paragraphs: [
          "In my experience the strongest setups are hybrid: SDI/fibre for cameras and the critical programme path, NDI where flexibility matters — playback, graphics, overflow screens and streaming contribution. My own IP-video focus is NDI basics with developing AV-over-IP capability, and I am direct with producers about that scope: the goal is a signal plan the crew can actually run reliably, not the newest label on the diagram.",
          "If you are planning a production in Dubai or the Gulf and want the signal path designed around the show — not the other way round — book a signal routing position and we will map it before load-in.",
        ],
      },
    ],
  },
  {
    status: "draft",
    slug: "behind-the-screens-signal-ajman-2026",
    title: "Behind the Screens at THE SIGNAL Ajman 2026",
    description:
      "CG and teleprompter operation at THE SIGNAL – Ajman Media Forum 2026: what it takes to keep graphics, screens and presenters in sync at a live forum.",
    pillar: "events",
    keyword: "CG operator UAE events",
    serviceId: "cg",
    serviceLabel: "CG & Screen Operator",
    image: "images/gallery-control-station.jpg",
    imageAlt: "Graphics and screen operation desk at a live media forum",
    readingMinutes: 4,
    body: [
      {
        paragraphs: [
          "At a media forum, the audience reads the show as much as they hear it: speaker names, session titles, holding slides and the words on the teleprompter all have to land at exactly the right second. At THE SIGNAL – Ajman Media Forum, held 18–19 November 2026, I worked as Teleprompter & CG Operator — two desks that look quiet from the hall and feel very different from behind the screens.",
        ],
      },
      {
        heading: "Two desks, one rhythm",
        paragraphs: [
          "CG operation is about accuracy under time pressure: the right name, the right title, spelled right, on screen before the speaker reaches the microphone — and cleared before it becomes wrong. Teleprompter operation is about pace: scrolling at the presenter's speed, not yours, and recovering invisibly when a speaker skips a paragraph or goes off script.",
          "Running both across a two-day forum means the preparation happens before the doors open: scripts loaded and checked, graphics built from the final running order, names verified with the organisers, and backup copies of everything within reach.",
        ],
      },
      {
        heading: "What organisers should plan for",
        paragraphs: [
          "Three things make this desk succeed. First, a final running order early enough to build and check graphics — late name changes are the number one source of on-screen errors. Second, rehearsal time with presenters, even ten minutes, so teleprompter pace and eye-lines are set. Third, one clear channel of communication between stage management and the graphics desk during the show.",
          "None of that is glamorous, and all of it is visible when it is missing. A clean forum broadcast is usually the result of boring preparation done properly.",
        ],
      },
      {
        heading: "Booking CG and teleprompter in the UAE",
        paragraphs: [
          "If your conference, forum or award ceremony in Dubai or the Emirates needs CG, screen operation or teleprompter covered by someone who has run those desks live, contact me for a competitive quote and book on WhatsApp.",
        ],
      },
    ],
  },
];
