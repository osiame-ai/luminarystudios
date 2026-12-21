import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Mail,
  Play,
} from "lucide-react";
import { Navigation } from "@/components/sections/Navigation";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { clients } from "@/content/clients";

type PageProps = {
  params: Promise<{ slug: string }>;
};

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
    </svg>
  );
}

/**
 * Converts any standard YouTube link (watch, youtu.be, shorts, embed)
 * into a clean, privacy-enhanced YouTube embed URL.
 */
function getYouTubeEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  let videoId: string | null = null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    videoId = trimmed;
  } else {
    try {
      const parsed = new URL(trimmed);
      if (parsed.hostname.includes("youtu.be")) {
        videoId = parsed.pathname.slice(1).split("/")[0] || null;
      } else if (parsed.hostname.includes("youtube.com")) {
        if (parsed.pathname.startsWith("/shorts/")) {
          videoId = parsed.pathname.split("/shorts/")[1]?.split("/")[0] || null;
        } else if (parsed.pathname.startsWith("/embed/")) {
          videoId = parsed.pathname.split("/embed/")[1]?.split("/")[0] || null;
        } else {
          videoId = parsed.searchParams.get("v");
        }
      }
    } catch {
      return null;
    }
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
    return null;
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function generateStaticParams() {
  return Object.keys(clients).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    return {
      title: "Not Found",
      robots: { index: false, follow: false },
    };
  }

  const targetName = client.company
    ? `${client.name} (${client.company})`
    : client.name;

  return {
    title: `Prepared for ${targetName}`,
    description: `Private video pitch prepared exclusively for ${targetName} by ${site.name}.`,
    robots: {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function ClientPortalPage({ params }: PageProps) {
  const { slug } = await params;
  const client = clients[slug];

  if (!client) {
    notFound();
  }

  const embedUrl = getYouTubeEmbedUrl(client.youtubeUrl);
  const highlights = client.highlights ?? [];
  const ctaLabel = client.ctaLabel ?? "Book a 15-Min Intro Call";
  const ctaHref = client.ctaHref ?? site.bookingHref;
  const recipientLabel = client.company
    ? `${client.name} · ${client.company}`
    : client.name;

  const whatsappText = `Hey ${site.name}, I just watched the video pitch prepared for ${client.company ?? client.name}!`;
  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(whatsappText)}`;
  const emailSubject = `Re: Video Pitch for ${client.company ?? client.name}`;
  const mailtoUrl = `mailto:${site.emails.sales}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <>
      <Navigation />

      <main className="bg-[var(--color-base)]">
        {/* ── 1. Greeting Header + Centered Video + Description ── */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Exclusive Client Badge */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-1.5 text-xs sm:text-sm font-medium text-[var(--color-text-muted)] shadow-xs">
                <span
                  className="w-2 h-2 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
                <span>Private Pitch &bull; Prepared for {recipientLabel}</span>
              </div>
            </div>

            {/* Personalized Greeting */}
            <div className="text-center mb-10 sm:mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--color-text-primary)] leading-[1.1]">
                {client.headline ? (
                  client.headline
                ) : (
                  <>
                    Hey{" "}
                    <span className="text-[var(--color-accent)]">
                      {client.name}
                    </span>
                    , here&apos;s your custom video pitch.
                  </>
                )}
              </h1>
            </div>

            {/* Centered Video Player */}
            <div className="relative rounded-2xl overflow-hidden border border-[var(--color-border-strong)] bg-[#0A0A0B] aspect-video shadow-[0_16px_48px_rgba(10,10,11,0.12),0_0_0_4px_var(--color-accent-glow-lg)]">
              {embedUrl ? (
                <iframe
                  src={embedUrl}
                  title={`Video pitch for ${client.name}`}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white">
                  <div className="w-16 h-16 rounded-full bg-[var(--color-accent-glow)] border border-[var(--color-accent)] flex items-center justify-center mb-4">
                    <Play className="w-7 h-7 text-[var(--color-accent)] ml-0.5" />
                  </div>
                  <p className="text-lg font-semibold mb-1">
                    Pitch Video Ready
                  </p>
                  <p className="text-sm text-zinc-400 max-w-md">
                    Paste your unlisted YouTube link into{" "}
                    <code className="text-[var(--color-accent-light)] font-mono">
                      content/clients.ts
                    </code>{" "}
                    and your video will appear right here.
                  </p>
                </div>
              )}
            </div>

            {/* Description Beneath Video */}
            <div className="mt-8 sm:mt-10 max-w-2xl mx-auto text-center">
              <p className="text-base sm:text-lg text-[var(--color-text-muted)] leading-relaxed whitespace-pre-line">
                {client.description}
              </p>
            </div>
          </div>
        </section>

        {/* ── 2. Key Info / Deliverables + Main Call to Action ── */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {highlights.length > 0 && (
              <div
                className={`grid grid-cols-1 gap-5 mb-10 ${
                  highlights.length === 2
                    ? "sm:grid-cols-2"
                    : highlights.length >= 3
                    ? "md:grid-cols-3"
                    : ""
                }`}
              >
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-7 transition-all duration-200 hover:border-[var(--color-accent)] hover:shadow-[0_0_0_3px_var(--color-accent-glow),0_4px_20px_rgba(0,0,0,0.06)]"
                  >
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-accent-glow)] text-[var(--color-accent)] mb-4">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Primary CTA Card */}
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-10 text-center shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <p className="text-xs sm:text-sm font-medium uppercase tracking-wider text-[var(--color-accent-dark)] mb-2">
                Next Steps
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--color-text-primary)] mb-3">
                Ready to get started, {client.name}?
              </h2>
              <p className="text-sm sm:text-base text-[var(--color-text-muted)] max-w-xl mx-auto mb-7">
                Lock in a quick intro chat to confirm your style, turnaround
                schedule, and goals—no pressure and no long contracts.
              </p>
              <Button asChild size="lg">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2"
                >
                  {ctaLabel}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ── 3. Contact Tabs (WhatsApp, Email, Book a Call) ── */}
        <section
          id="contact"
          aria-label="Reply to this pitch"
          className="pb-20 sm:pb-28 border-t border-[var(--color-border)] pt-16 sm:pt-20"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10 sm:mb-12">
              <p className="text-sm font-medium text-[var(--color-text-muted)] tracking-wide uppercase mb-2">
                Get Back to Us
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--color-text-primary)] mb-3">
                Reply the way you prefer.
              </h2>
              <p className="text-base text-[var(--color-text-muted)] max-w-lg mx-auto">
                Have a question after watching? Message us directly on WhatsApp,
                send an email, or pick a time on our calendar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Tab 1: WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#25D366] hover:shadow-[0_0_0_3px_rgba(37,211,102,0.16),0_4px_20px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#25D366]/12 text-[#25D366] mb-5 transition-transform duration-200 group-hover:scale-110">
                    <WhatsAppIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1.5">
                    WhatsApp
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    Fastest way to reply or send over raw clips and questions.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#16A34A]">
                    Chat on WhatsApp
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[#16A34A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </a>

              {/* Tab 2: Email */}
              <a
                href={mailtoUrl}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[0_0_0_3px_var(--color-accent-glow),0_4px_20px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-accent-glow)] text-[var(--color-accent)] mb-5 transition-transform duration-200 group-hover:scale-110">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1.5">
                    Email
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    Prefer email? Send over your thoughts or project brief.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--color-accent-dark)] truncate">
                    {site.emails.sales}
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ml-2"
                    aria-hidden="true"
                  />
                </div>
              </a>

              {/* Tab 3: Book a Call */}
              <Link
                href={site.bookingHref}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-accent)] hover:shadow-[0_0_0_3px_var(--color-accent-glow),0_4px_20px_rgba(0,0,0,0.06)]"
              >
                <div>
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-accent-glow)] text-[var(--color-accent)] mb-5 transition-transform duration-200 group-hover:scale-110">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-1.5">
                    Book a Call
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    Pick a 15-minute slot directly on our calendar.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--color-accent-dark)]">
                    Schedule a chat
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </div>

            <p className="mt-8 text-center text-sm text-[var(--color-text-muted)]">
              Or call us directly on{" "}
              <a
                href={`tel:${site.phone.replace(/\s/g, "")}`}
                className="font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
              >
                {site.phone}
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
