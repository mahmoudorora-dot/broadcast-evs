export type PillarId = "operations" | "technology" | "events";

export interface Pillar {
  id: PillarId;
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface UpcomingTopic {
  slug: string;
  title: string;
  pillar: PillarId;
  angle: string;
  keyword: string;
  serviceId: string;
  serviceLabel: string;
}

export interface Article {
  slug: string;
  title: string;
  description: string;
  pillar: PillarId;
  keyword: string;
  serviceId: string;
  serviceLabel: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  readingMinutes: number;
  lang?: "en" | "ar";
  alternateSlug?: string;
  body: { heading?: string; paragraphs: string[] }[];
}

export const pillars: Pillar[] = [
  {
    id: "operations",
    label: "Hands-on operations",
    title: "From the control room floor",
    description:
      "Practical notes on EVS replay, CG and teleprompter operation, installation, signal paths and the checks that keep a live show on air.",
    image: "images/album/album-evs-replay.jpg",
    imageAlt: "EVS LSM replay position with multiviewer monitors — Mahmoud Orabi live production work",
  },
  {
    id: "technology",
    label: "Latest broadcast tech",
    title: "New tools, explained plainly",
    description:
      "AV-over-IP, NDI, SMPTE ST 2110, cloud streaming and AI in replay and graphics — what is ready to use now, and what is still developing.",
    image: "images/album/album-fibre-rack.jpg",
    imageAlt: "Fibre and SDI cabling in a broadcast rack — Mahmoud Orabi installation work",
  },
  {
    id: "events",
    label: "Events & behind the scenes",
    title: "Lessons from live productions",
    description:
      "Behind-the-scenes notes from world championships, media forums and live events across the UAE, the Gulf and beyond.",
    image: "images/album/album-switcher-desk.jpg",
    imageAlt: "Mahmoud Orabi at the vision mixer during a live event production",
  },
];

/** Topics announced publicly. Bodies are drafted separately and published only after Mahmoud's review. */
export const upcomingTopics: UpcomingTopic[] = [
  { slug: "evs-replay-operator-match-day", title: "EVS Replay Operator in Dubai: What Producers Should Know Before Match Day", pillar: "operations", angle: "The replay desk before, during and after a live match.", keyword: "EVS replay operator Dubai", serviceId: "evs", serviceLabel: "EVS Replay Operator" },
  { slug: "ndi-vs-sdi-live-events", title: "NDI vs SDI: What Event Producers Need to Know in 2027", pillar: "technology", angle: "A practical comparison for choosing the right signal infrastructure.", keyword: "NDI vs SDI live events", serviceId: "routing", serviceLabel: "Signal Routing & Fault Isolation" },
  { slug: "behind-the-screens-signal-ajman-2026", title: "Behind the Screens at THE SIGNAL Ajman 2026", pillar: "events", angle: "CG and teleprompter operation at a live media forum.", keyword: "CG operator UAE events", serviceId: "cg", serviceLabel: "CG & Screen Operator" },
  { slug: "pre-show-checklist-on-air-failures", title: "The Pre-Show Checklist That Prevents On-Air Failures", pillar: "operations", angle: "Signal, cabling and power checks before going live.", keyword: "broadcast installation checklist", serviceId: "rigging", serviceLabel: "Broadcast Installation & Rigging" },
  { slug: "av-over-ip-st2110-explained", title: "AV-over-IP and ST 2110, Explained for Producers", pillar: "technology", angle: "The concepts in plain language, and how ready they are today.", keyword: "AV-over-IP broadcast UAE", serviceId: "routing", serviceLabel: "Signal Routing & Fault Isolation" },
  { slug: "live-streaming-conference", title: "Live Streaming a Conference Without Losing the Room", pillar: "operations", angle: "Blending the in-room audience with the stream and remote guests.", keyword: "live streaming operator Dubai", serviceId: "streaming", serviceLabel: "Live Streaming Operator" },
  { slug: "ai-replay-graphics", title: "AI in Replay and Graphics: Helpful Tool, Not a Replacement", pillar: "technology", angle: "Realistic uses of AI at the replay and graphics desks.", keyword: "AI sports replay broadcast", serviceId: "evs", serviceLabel: "EVS Replay Operator" },
  { slug: "world-championship-redundancy", title: "What World Championship Broadcasts Teach About Redundancy", pillar: "events", angle: "Backup paths and calm fault isolation on major events.", keyword: "world championship broadcast crew", serviceId: "crew", serviceLabel: "Crew & Multi-Position Staffing" },
  { slug: "cg-led-teleprompter-roles", title: "CG, LED Screens and Teleprompter: Who Does What?", pillar: "operations", angle: "Splitting responsibilities across a live event stage.", keyword: "teleprompter operator Dubai", serviceId: "teleprompter", serviceLabel: "Teleprompter Operator" },
  { slug: "cloud-production-gulf", title: "Cloud Production in the Gulf: When It Makes Sense", pillar: "technology", angle: "Where cloud workflows help, and where on-site still wins.", keyword: "cloud live production Gulf", serviceId: "streaming", serviceLabel: "Live Streaming Operator" },
  { slug: "rigging-broadcast-venue", title: "Rigging a Broadcast Venue: Fibre, SDI and Signal Paths", pillar: "operations", angle: "Camera-to-CCU fibre runs and complete event cabling.", keyword: "broadcast rigging UAE", serviceId: "rigging", serviceLabel: "Broadcast Installation & Rigging" },
  { slug: "multi-position-broadcast-crew", title: "Building a Multi-Position Broadcast Crew for One Event", pillar: "events", angle: "Coordinating positions and equipment for a full production.", keyword: "broadcast crew hire Dubai", serviceId: "crew", serviceLabel: "Crew & Multi-Position Staffing" },
];

/**
 * Published articles only. Drafts live in ./insights/drafts.ts and are
 * intentionally not imported by the app, so no draft body ships to the
 * live site before Mahmoud reviews and approves it.
 */
export const publishedArticles: Article[] = [
  {
    slug: "obs-checklist-before-going-live",
    title: "Before You Go Live: The OBS Checklist That Prevents Most Problems",
    description:
      "Upload speed, wired network, source and audio checks, a backup scene and a private test stream: the OBS checklist Mahmoud Orabi runs before any live stream in Dubai and the UAE.",
    pillar: "operations",
    keyword: "OBS operator Dubai",
    serviceId: "streaming",
    serviceLabel: "OBS & Live Streaming Operator",
    // Article cover: OBS running during a live event; stream links blurred for safety.
    image: "images/obs-checklist-live-event.svg",
    imageAlt: "OBS running during a live event stream — Mahmoud Orabi live streaming work, stream links blurred",
    readingMinutes: 4,
    publishedAt: "2026-12-30",
    lang: "en",
    alternateSlug: "obs-checklist-before-going-live-ar",
    body: [
      { paragraphs: ["Most live-stream problems do not start during the stream. They start before it: settings that were never tested, audio nobody listened to, and an upload speed nobody measured. This is the checklist I run before any stream, whether it is an event or a creator setup."] },
      { heading: "1. Measure upload speed, not download", paragraphs: ["Streaming uses your upload speed. Test it in the same place, at roughly the same time as the real stream, and keep your bitrate clearly below the real speed. If the connection is unstable, lower the bitrate — a stable lighter picture beats a heavy one that keeps buffering."] },
      { heading: "2. Wired network before Wi-Fi", paragraphs: ["If you can plug in an Ethernet cable, do it. Wi-Fi can look fine in a test and weaken when the venue fills up. If Wi-Fi is the only option, stay close to the router and test in conditions close to the real stream."] },
      { heading: "3. Test every source on its own", paragraphs: ["Camera, screen share, videos, and a remote guest — see and hear each source alone before combining them into one scene. That way, if something is wrong, you know exactly where it comes from."] },
      { heading: "4. Audio matters more than picture", paragraphs: ["Viewers forgive a softer picture. They do not forgive audio that cuts out, sits too low, or echoes. Listen on headphones, keep the microphone level safely below red, and mute every audio source you are not using."] },
      { heading: "5. Keep a backup scene ready", paragraphs: ["Prepare a short-break scene you can switch to with one click if something fails. It turns a technical problem from a panic on air into a normal pause your audience already understands."] },
      { heading: "6. Run a private test stream first", paragraphs: ["Do an unlisted or recorded test with the exact same settings, then watch it on your phone as a viewer: picture, audio, delay, and lip sync. Five minutes of testing saves an hour of fixing things in front of your audience."] },
      { heading: "7. Close everything you do not need", paragraphs: ["Automatic updates, notifications, and apps eating your network or CPU all get closed before going live. During the stream, the streaming machine has one job only.", "A stable stream is not magic settings. It is an organised check before you press the button. If you want your streaming setup adjusted to your own devices and internet speed, or an operator to run the stream at your event, the details are on orabi.media and prices are on request."] },
    ],
  },
  {
    slug: "obs-checklist-before-going-live-ar",
    title: "قبل ما تطلع لايف: قائمة فحص OBS اللي بتمنع أغلب المشاكل",
    description: "سرعة الرفع، كابل الشبكة، فحص المصادر والصوت، مشهد احتياطي وبث تجريبي خاص: قائمة فحص OBS التي يمشي عليها محمود عرابي قبل أي بث مباشر في دبي والإمارات.",
    pillar: "operations",
    keyword: "مشغل OBS دبي",
    serviceId: "streaming",
    serviceLabel: "OBS & Live Streaming Operator",
    image: "images/obs-checklist-live-event.svg",
    imageAlt: "برنامج OBS أثناء بث فعالية مباشرة — من عمل محمود عرابي، روابط البث مطموسة للأمان",
    readingMinutes: 4,
    publishedAt: "2026-12-30",
    lang: "ar",
    alternateSlug: "obs-checklist-before-going-live",
    body: [
      { paragraphs: ["أغلب مشاكل البث المباشر ما بتحصلش أثناء اللايف، هي بتحصل قبله: إعدادات ما اتجربتش، صوت ما اتسمعش، وسرعة رفع ما اتقاستش. دي القائمة اللي بمشي عليها قبل أي بث، سواء فعالية أو ستريم لصانع محتوى."] },
      { heading: "1. قيس سرعة الرفع، مش التحميل", paragraphs: ["البث بيستهلك سرعة الرفع. قيسها في نفس مكان البث ونفس الوقت تقريبًا، وخلي الـ bitrate أقل من السرعة الفعلية بهامش أمان واضح. لو السرعة بتتذبذب، قلّل الـ bitrate — صورة ثابتة أخف أحسن من صورة تقيلة بتقطع."] },
      { heading: "2. كابل شبكة قبل الواي فاي", paragraphs: ["لو تقدر توصل كابل Ethernet، اعمل كده. الواي فاي ممكن يبقى كويس في التجربة ويضعف وقت الزحمة. ولو مفيش غير واي فاي، قرّب من الراوتر وجرّب في ظروف شبه وقت البث الحقيقي."] },
      { heading: "3. جرّب كل مصدر لوحده", paragraphs: ["الكاميرا، مشاركة الشاشة، الفيديوهات، والضيف اللي داخل من بعيد — كل مصدر يتشاف ويتسمع لوحده قبل ما يتجمعوا في مشهد واحد. كده لو في مشكلة هتعرف جاية منين بالظبط."] },
      { heading: "4. الصوت أهم من الصورة", paragraphs: ["الناس ممكن تستحمل صورة أقل جودة، بس ما بتستحملش صوت بيقطع أو واطي أو فيه صدى. اسمع بسماعة، ظبط مستوى المايك بعيد عن الأحمر، واقفل أي مصدر صوت مش مستخدم."] },
      { heading: "5. مشهد احتياطي جاهز", paragraphs: ["جهّز مشهد استراحة قصيرة تقدر تروح له بضغطة واحدة لو حصلت مشكلة. ده بيحول العطل من لحظة ارتباك على الهواء لاستراحة عادية الجمهور متعود عليها."] },
      { heading: "6. بث تجريبي خاص قبل الحقيقي", paragraphs: ["اعمل بثًا تجريبيًا غير معلن أو مسجلًا بنفس الإعدادات، وشوفه من تليفونك كمشاهد: الصورة، الصوت، التأخير، ومزامنة الشفايف مع الكلام. خمس دقايق تجربة بيوفروا ساعة إصلاح قدام الجمهور."] },
      { heading: "7. اقفل اللي مالوش لازمة", paragraphs: ["التحديثات التلقائية، الإشعارات، والبرامج اللي بتسحب الشبكة أو المعالج — كلها تتقفل قبل اللايف. جهاز البث وقت الهواء شغلته واحدة بس.", "الخلاصة: البث المستقر مش إعدادات سحرية، هو فحص منظم قبل ما تطلع. لو عايز حد يظبط لك إعداد البث على أجهزتك وسرعة الإنترنت عندك، أو يشغّل البث معاك في فعاليتك، التفاصيل على orabi.media والأسعار عند الطلب."] },
    ],
  },
  {
    slug: "evs-replay-operator-match-day",
    title: "EVS Replay Operator in Dubai: What Producers Should Know Before Match Day",
    description:
      "From pre-match checks to the final highlights package: what an EVS replay operator in Dubai actually does across a live match day, and why the desk matters to the director.",
    pillar: "operations",
    keyword: "EVS replay operator Dubai",
    serviceId: "evs",
    serviceLabel: "EVS Replay Operator",
    // Article cover: Mahmoud's real EVS position inside an OB truck (album photo).
    image: "images/album/album-ob-evs.jpg",
    imageAlt: "EVS replay position inside an OB truck — Mahmoud Orabi live production work",
    readingMinutes: 5,
    publishedAt: "2026-12-25",
    lang: "en",
    alternateSlug: "evs-replay-operator-dubai-ar",
    body: [
      {
        paragraphs: [
          "When viewers see a slow-motion replay seconds after a goal, it looks automatic. It is not. Behind that moment is a replay operator who has been preparing since long before kick-off — and who will still be working after the final whistle. Here is what the job actually looks like across a match day.",
        ],
      },
      {
        heading: "Before the match: preparation is the job",
        paragraphs: [
          "The day starts with checks, not replays. On EVS XT2/XT3 systems with LSM-VIA control, I verify that every camera feed is recording on the right channels, that audio is embedded and monitored, and that the playlist and clip naming are ready for the director's workflow. A replay desk that is configured wrong at 4pm becomes a problem on air at 8pm.",
          "This is also when I confirm the communication path: talkback to the director, the producer's priorities for highlights, and any sponsor or graphic elements that must appear with replays. Knowing what the director wants before the match is what makes the first replay fast.",
        ],
      },
      {
        heading: "During the match: speed with judgement",
        paragraphs: [
          "Live, the work is a loop: watch every angle, mark the moment, build the clip, and have it ready before the director asks. Frame-accurate in and out points matter — a replay that starts two seconds late misses the contact that caused the foul. Slow-motion speed is a judgement call too: enough to show the detail, not so much that the moment dies.",
          "At the same time I am building the story of the match in clips: chances, saves, incidents, celebrations. Those clips become the half-time and full-time highlights, so tagging them properly during play saves everyone time later.",
        ],
      },
      {
        heading: "After the match: highlights and handover",
        paragraphs: [
          "The final whistle is not the end. The highlights package has to be assembled, checked and played out cleanly, and key clips are exported or handed over for news, social media and archive. A tidy clip list means the next team can find any moment in seconds.",
        ],
      },
      {
        heading: "Why productions book a dedicated operator",
        paragraphs: [
          "A director cannot direct and hunt for replays at the same time. A dedicated EVS operator in Dubai or anywhere in the Gulf keeps replay, slow-motion and highlights ready on demand, so the broadcast never waits for its own pictures. If your next match or tournament needs that desk covered, contact me for a competitive quote and book the position on WhatsApp.",
        ],
      },
    ],
  },
  {
    slug: "evs-replay-operator-dubai-ar",
    title: "مشغّل EVS في دبي: ما الذي يجب أن يعرفه المنتج قبل يوم المباراة؟",
    description: "من فحوصات ما قبل المباراة إلى باقة أبرز اللقطات: ماذا يفعل مشغّل إعادة EVS في دبي فعليًا خلال يوم مباراة مباشر، ولماذا يهم هذا المكتب المخرج.",
    pillar: "operations",
    keyword: "مشغل EVS دبي",
    serviceId: "evs",
    serviceLabel: "EVS Replay Operator",
    // غلاف المقال: موقع EVS الحقيقي لمحمود داخل عربة بث (صورة من الألبوم).
    image: "images/album/album-ob-evs.jpg",
    imageAlt: "موقع إعادة EVS داخل عربة بث — من عمل محمود عرابي في الإنتاج المباشر",
    readingMinutes: 5,
    publishedAt: "2026-12-25",
    lang: "ar",
    alternateSlug: "evs-replay-operator-match-day",
    body: [
      { paragraphs: ["عندما يرى المشاهد إعادة بالحركة البطيئة بعد ثوانٍ من الهدف، يبدو الأمر تلقائيًا. لكنه ليس كذلك. خلف تلك اللحظة مشغّل إعادة يستعد منذ ما قبل انطلاق المباراة، ويظل يعمل بعد صافرة النهاية. إليك شكل هذا العمل فعليًا خلال يوم المباراة."] },
      { heading: "قبل المباراة: الاستعداد هو العمل", paragraphs: ["يبدأ اليوم بالفحوصات لا بالإعادات. على أنظمة EVS XT2/XT3 مع تحكم LSM-VIA أتحقق أن كل كاميرا تُسجَّل على القنوات الصحيحة، وأن الصوت موجود ويُراقَب، وأن قائمة التشغيل وتسمية المقاطع جاهزة لسير عمل المخرج. مكتب إعادة مضبوط خطأً عصرًا يصبح مشكلة على الهواء مساءً.", "في هذا الوقت أيضًا أؤكد قناة التواصل مع المخرج وأولويات المنتج لأبرز اللقطات وأي عناصر رعاية أو جرافيك يجب أن تظهر مع الإعادات. معرفة ما يريده المخرج قبل المباراة هي ما يجعل أول إعادة سريعة."] },
      { heading: "أثناء المباراة: سرعة مع حُكم سليم", paragraphs: ["على الهواء العمل حلقة متصلة: متابعة كل الزوايا، تحديد اللحظة، بناء المقطع، وتجهيزه قبل أن يطلبه المخرج. دقة نقاط البداية والنهاية مهمة؛ إعادة تبدأ متأخرة ثانيتين قد تفقد لحظة الاحتكاك التي سببت الخطأ. وسرعة الحركة البطيئة قرار تقديري: كافية لإظهار التفاصيل دون قتل اللحظة.", "في الوقت نفسه أبني قصة المباراة بالمقاطع: الفرص والتصديات واللقطات الجدلية والاحتفالات. هذه المقاطع تصبح أبرز لقطات الشوطين والمباراة، فتصنيفها جيدًا أثناء اللعب يوفر وقت الجميع لاحقًا."] },
      { heading: "بعد المباراة: أبرز اللقطات والتسليم", paragraphs: ["صافرة النهاية ليست النهاية. باقة أبرز اللقطات يجب أن تُجمَّع وتُفحص وتُعرض بسلاسة، والمقاطع المهمة تُسلَّم للأخبار والسوشيال ميديا والأرشيف. قائمة مقاطع مرتبة تعني أن الفريق التالي يجد أي لحظة في ثوانٍ."] },
      { heading: "لماذا تحجز الإنتاجات مشغّلًا متخصصًا؟", paragraphs: ["المخرج لا يستطيع الإخراج والبحث عن الإعادات في وقت واحد. مشغّل EVS متخصص في دبي أو أي مكان بالخليج يبقي الإعادة والحركة البطيئة وأبرز اللقطات جاهزة عند الطلب، فلا ينتظر البث صوره. إذا احتاجت مباراتك أو بطولتك القادمة هذا المكتب، تواصل معي لعرض سعر تنافسي واحجز البوزيشن عبر واتساب."] },
    ],
  }
];

export const pillarById = (id: PillarId) => pillars.find((pillar) => pillar.id === id)!;
