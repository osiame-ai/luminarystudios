export type ClientHighlight = {
  title: string;
  detail: string;
};

export type ClientPitch = {
  /** Client's first name or full name (shown in the greeting) */
  name: string;
  /** Company or brand name (optional, shown in the top badge) */
  company?: string;
  /** Optional custom headline — leave blank for automatic greeting */
  headline?: string;
  /** Description shown right underneath your pitch video */
  description: string;
  /** Paste your unlisted YouTube link here (youtube.com/watch?v=... or youtu.be/...) */
  youtubeUrl: string;
  /** Optional cards underneath the video (deliverables, timeline, notes) */
  highlights?: ClientHighlight[];
  /** Optional custom CTA button text (defaults to "Book a 15-Min Call") */
  ctaLabel?: string;
  /** Optional custom CTA link (defaults to "/book") */
  ctaHref?: string;
};

/**
 * ============================================================
 * CLIENT PORTALS — Add a new client below whenever you pitch!
 *
 * The key name becomes the secret URL:
 * e.g. "acme-media" -> yoursite.com/for/acme-media
 *
 * Tip: Add random characters at the end (e.g. "acme-x8k2")
 * so nobody can guess the link.
 * ============================================================
 */
export const clients: Record<string, ClientPitch> = {
  "demo-client": {
    name: "Alex",
    company: "Apex Fitness",
    description:
      "I put together a quick 2-minute breakdown showing how we can turn your raw gym footage into high-retention short-form reels and ad creatives that actually bring in local members—without adding filming stress to your week.",
    youtubeUrl: "",
    highlights: [
      {
        title: "12 Short-Form Reels / Month",
        detail:
          "Hook-driven editing, dynamic captions, sound design, and color grading built for Instagram & TikTok.",
      },
      {
        title: "48-Hour Turnaround",
        detail:
          "Send raw clips in Google Drive or Frame.io and receive ready-to-post edits within two business days.",
      },
      {
        title: "Done-For-You Creative Direction",
        detail:
          "Monthly content prompts and hook ideas tailored to your brand so you always know what to film.",
      },
    ],
    ctaLabel: "Book a 15-Min Intro Call",
  },
};
