import { ArrowRight, BookOpen, CalendarCheck, MessageCircle, Sparkles } from 'lucide-react';
import { ARTICLES, buildWhatsappUrl } from '../data/articlesData';
import { BUSINESS } from '../data/mawidaData';

interface BlogIndexPageProps {
  onNavigate: (path: string) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const quickWhatsappUrl = buildWhatsappUrl(
    "Hi Mawida Laundry & Dry Cleaners! I'd like to request a quote or book a pickup in Randburg."
  );

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF]">
            <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Garment Care Guides · Randburg</span>
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#172D3A] dark:text-[#EEF4F8] tracking-tight">
            Laundry, Stain Removal &amp; Dry Cleaning Articles
          </h1>
          <p className="text-base sm:text-lg text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
            Practical guides from {BUSINESS.name} at {BUSINESS.address.shortDisplay}—covering
            Randburg dry cleaning rates, emergency stain first-aid, suit &amp; gown care, and
            duvet or curtain maintenance.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/book-pickup"
              onClick={(e) => handleNav(e, '/book-pickup')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Pickup</span>
            </a>
            <a
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] bg-white dark:bg-[#13202B] text-sm font-semibold hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp {BUSINESS.phoneDisplay}</span>
            </a>
            <a
              href="/dry-cleaners-randburg"
              onClick={(e) => handleNav(e, '/dry-cleaners-randburg')}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3 text-sm font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline"
            >
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Dry Cleaners Randburg Guide</span>
            </a>
          </div>
        </header>

        <section aria-label="Published articles" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTICLES.map((article, index) => (
            <article
              key={article.slug}
              className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#076F85]/60 dark:hover:border-[#56C4DC]/60"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-[#2476A6] dark:text-[#7CE8FF]">
                    0{index + 1}. {article.category}
                  </span>
                  <span className="text-[#4A5B66] dark:text-[#B4C6D2]">{article.readTime}</span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8] leading-snug">
                  <a
                    href={article.path}
                    onClick={(e) => handleNav(e, article.path)}
                    className="hover:text-[#076F85] dark:hover:text-[#56C4DC] transition-colors"
                  >
                    {article.headline}
                  </a>
                </h2>

                <p className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
                  {article.intro}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#D5DDE3]/70 dark:border-[#243746] flex flex-wrap items-center justify-between gap-3">
                <a
                  href={article.path}
                  onClick={(e) => handleNav(e, article.path)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={buildWhatsappUrl(article.whatsappPrefill)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </article>
          ))}
        </section>

        <section className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Need Door-to-Door Pickup or Same-Day Advice?
            </h2>
            <p className="text-sm sm:text-base text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              Book a scheduled collection across Ferndale, Bordeaux, Blairgowrie, Cresta, Linden,
              Northriding and Bryanston, or drop off directly at {BUSINESS.address.shortDisplay} (
              {BUSINESS.hours.displayLine}).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/book-pickup"
              onClick={(e) => handleNav(e, '/book-pickup')}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
            >
              <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Pickup</span>
            </a>
            <a
              href={quickWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#076F85] dark:border-[#56C4DC] text-[#076F85] dark:text-[#56C4DC] bg-white dark:bg-[#13202B] text-sm font-semibold hover:bg-[#F4F6F8] dark:hover:bg-[#1B2C39] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
