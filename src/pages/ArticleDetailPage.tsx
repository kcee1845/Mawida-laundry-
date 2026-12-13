import { ArrowLeft, ArrowRight, CalendarCheck, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FaqAccordion } from '../components/FaqAccordion';
import { ARTICLES, buildWhatsappUrl, type ArticleItem } from '../data/articlesData';
import { BUSINESS, SERVICES } from '../data/mawidaData';

interface ArticleDetailPageProps {
  article: ArticleItem;
  onNavigate: (path: string) => void;
}

export function ArticleDetailPage({ article, onNavigate }: ArticleDetailPageProps) {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const whatsappUrl = buildWhatsappUrl(article.whatsappPrefill);
  const relatedServices = SERVICES.filter((s) => article.relatedServiceIds.includes(s.id));
  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <div className="py-10 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <a
            href="/blog"
            onClick={(e) => handleNav(e, '/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076F85] dark:text-[#56C4DC] hover:underline"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to All Articles</span>
          </a>
        </div>

        <article className="space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF]">
              <span>{article.category}</span>
              <span aria-hidden="true" className="text-[#4A5B66] dark:text-[#B4C6D2]">
                ·
              </span>
              <span className="text-[#4A5B66] dark:text-[#B4C6D2]">{article.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172D3A] dark:text-[#EEF4F8] leading-tight">
              {article.headline}
            </h1>

            <div className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5 sm:p-6">
              <p className="text-base text-[#172D3A] dark:text-[#EEF4F8] font-medium leading-relaxed">
                {article.summaryHighlight}
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
              {article.intro}
            </p>
          </header>

          {article.sections.map((section) => (
            <section
              key={section.heading}
              className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-6 sm:p-8 space-y-5"
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                {section.heading}
              </h2>

              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm sm:text-base text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              {section.table && (
                <div className="overflow-x-auto rounded-lg border border-[#D5DDE3] dark:border-[#243746]">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F4F6F8] dark:bg-[#0E1821] border-b border-[#D5DDE3] dark:border-[#243746]">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            scope="col"
                            className="px-4 py-3 font-display font-bold text-[#172D3A] dark:text-[#EEF4F8]"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D5DDE3] dark:divide-[#243746]">
                      {section.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, idx) => (
                            <td
                              key={`${row[0]}-${idx}`}
                              className={`px-4 py-3 align-top ${
                                idx === 0
                                  ? 'font-semibold text-[#172D3A] dark:text-[#EEF4F8]'
                                  : idx === 1
                                    ? 'font-medium text-[#076F85] dark:text-[#56C4DC] tabular-nums'
                                    : 'text-[#4A5B66] dark:text-[#B4C6D2]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {section.note && (
                <p className="text-xs sm:text-sm italic text-[#4A5B66] dark:text-[#B4C6D2]">
                  {section.note}
                </p>
              )}

              {section.bullets && (
                <ul className="space-y-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet.text}
                      className="text-sm sm:text-base text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed pl-4 border-l-2 border-[#076F85] dark:border-[#56C4DC]"
                    >
                      {bullet.title && (
                        <strong className="text-[#172D3A] dark:text-[#EEF4F8]">
                          {bullet.title}:{' '}
                        </strong>
                      )}
                      <span>{bullet.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.numbered && (
                <ol className="space-y-5">
                  {section.numbered.map((item, idx) => (
                    <li key={item.title} className="space-y-2">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                        <span className="text-[#076F85] dark:text-[#56C4DC] tabular-nums mr-1.5">
                          {idx + 1}.
                        </span>
                        {item.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed">
                        {item.text}
                      </p>
                      {item.subBullets && (
                        <ul className="space-y-1.5 pt-1 pl-4">
                          {item.subBullets.map((sub) => (
                            <li
                              key={`${item.title}-${sub.text}`}
                              className="text-sm text-[#4A5B66] dark:text-[#B4C6D2] leading-relaxed"
                            >
                              <strong className="text-[#172D3A] dark:text-[#EEF4F8]">
                                {sub.label}{' '}
                              </strong>
                              <span>{sub.text}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </section>
          ))}

          {article.faqs.length > 0 && (
            <section className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={article.faqs} idPrefix={`article-${article.slug}`} />
            </section>
          )}

          <section className="bg-[#172D3A] dark:bg-[#0D1E2A] text-white on-navy rounded-xl border border-white/10 dark:border-[#243746] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-white">{article.ctaHeading}</h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">{article.ctaCopy}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/book-pickup"
                onClick={(e) => handleNav(e, '/book-pickup')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-white text-[#172D3A] text-sm font-bold hover:bg-[#E0F2FE] transition-colors"
              >
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{article.bookButtonLabel}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#076F85] dark:bg-[#0A849D] text-white text-sm font-semibold hover:bg-[#055B6D] dark:hover:bg-[#076F85] transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{article.whatsappButtonLabel}</span>
              </a>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-white/30 text-white text-sm font-semibold hover:bg-white/10 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
            </div>
            <p className="text-xs text-white/80 flex items-start gap-2 pt-1">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#8FD3E8]" aria-hidden="true" />
              <span>
                {article.suburbsLine} Store: {BUSINESS.address.shortDisplay} ({BUSINESS.hours.displayLine}).
              </span>
            </p>
          </section>
        </article>

        {relatedServices.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
              Related Services at Mawida Randburg
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map((svc) => (
                <a
                  key={svc.id}
                  href={`/services/${svc.id}`}
                  onClick={(e) => handleNav(e, `/services/${svc.id}`)}
                  className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-5 flex items-center justify-between gap-4 hover:border-[#076F85] dark:hover:border-[#56C4DC] transition-colors"
                >
                  <div>
                    <h3 className="font-display font-bold text-base text-[#172D3A] dark:text-[#EEF4F8]">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-[#4A5B66] dark:text-[#B4C6D2] mt-1">
                      {svc.homeSummary}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#076F85] dark:text-[#56C4DC]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-4 pt-2 border-t border-[#D5DDE3] dark:border-[#243746]">
          <h2 className="font-display text-xl font-bold text-[#172D3A] dark:text-[#EEF4F8]">
            More Care Guides from Mawida
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherArticles.map((other) => (
              <a
                key={other.slug}
                href={other.path}
                onClick={(e) => handleNav(e, other.path)}
                className="bg-white dark:bg-[#13202B] rounded-xl border border-[#D5DDE3] dark:border-[#243746] p-4 space-y-2 hover:border-[#076F85] dark:hover:border-[#56C4DC] transition-colors"
              >
                <span className="text-xs font-semibold text-[#2476A6] dark:text-[#7CE8FF]">
                  {other.category}
                </span>
                <h3 className="font-display text-sm font-bold text-[#172D3A] dark:text-[#EEF4F8] leading-snug">
                  {other.headline}
                </h3>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
