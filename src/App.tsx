import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { Navbar } from './components/Navbar';
import { resolveAnyRoute } from './data/mawidaData';
import {
  buildStructuredDataGraph,
  getCanonicalUrl,
  getSocialImageUrl,
} from './data/seoSchema';
import { AboutPage } from './pages/AboutPage';
import { AreaMicrositePage } from './pages/AreaMicrositePage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BlogIndexPage } from './pages/BlogIndexPage';
import { BookPickupPage } from './pages/BookPickupPage';
import { CommercialPage } from './pages/CommercialPage';
import { ContactPage } from './pages/ContactPage';
import { DryCleanersRandburgPage } from './pages/DryCleanersRandburgPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { ServicesPage } from './pages/ServicesPage';
import { SingleServicePage } from './pages/SingleServicePage';

interface LocationState {
  pathname: string;
  hash: string;
  serviceParam: string | null;
}

function normalizePath(rawPath: string): string {
  return resolveAnyRoute(rawPath).pathname;
}

function readLocation(): LocationState {
  if (typeof window === 'undefined') {
    return { pathname: '/', hash: '', serviceParam: null };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    pathname: normalizePath(window.location.pathname),
    hash: window.location.hash,
    serviceParam: params.get('service'),
  };
}

export type ThemeMode = 'auto' | 'light' | 'dark';

function readStoredThemeMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = window.localStorage.getItem('mawida-theme');
    if (saved === 'light' || saved === 'dark' || saved === 'auto') {
      return saved;
    }
  } catch {
    // Ignore storage read failure
  }
  return 'auto';
}

export default function App() {
  const [loc, setLoc] = useState<LocationState>(() => readLocation());
  const [navTick, setNavTick] = useState(0);
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => readStoredThemeMode());

  useEffect(() => {
    const root = document.documentElement;
    const media =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    const applyTheme = () => {
      const systemDark = Boolean(media && media.matches);
      const isDark = themeMode === 'dark' || (themeMode === 'auto' && systemDark);
      root.dataset.theme = themeMode;
      root.classList.toggle('dark', isDark);
      root.style.colorScheme = themeMode === 'auto' ? 'light dark' : themeMode;
    };

    applyTheme();
    try {
      window.localStorage.setItem('mawida-theme', themeMode);
    } catch {
      // Ignore storage write failure
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== 'mawida-theme') return;
      const next = event.newValue;
      if (next === 'light' || next === 'dark' || next === 'auto') {
        setThemeMode(next);
      }
    };
    window.addEventListener('storage', handleStorage);

    if (themeMode !== 'auto' || !media) {
      return () => window.removeEventListener('storage', handleStorage);
    }

    const handleSystemChange = () => applyTheme();
    const handleVisibilityChange = () => {
      if (!document.hidden) applyTheme();
    };

    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', handleSystemChange);
    } else if (typeof media.addListener === 'function') {
      media.addListener(handleSystemChange);
    }
    window.addEventListener('focus', handleSystemChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleSystemChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (typeof media.removeEventListener === 'function') {
        media.removeEventListener('change', handleSystemChange);
      } else if (typeof media.removeListener === 'function') {
        media.removeListener(handleSystemChange);
      }
    };
  }, [themeMode]);

  const navigate = useCallback((target: string) => {
    const url = new URL(target, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextHash = url.hash;
    const nextService = url.searchParams.get('service');

    const fullTarget = `${nextPath}${url.search}${nextHash}`;
    if (
      window.location.pathname + window.location.search + window.location.hash !==
      fullTarget
    ) {
      window.history.pushState(null, '', fullTarget);
    }

    setLoc({
      pathname: nextPath,
      hash: nextHash,
      serviceParam: nextService,
    });
    setNavTick((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLoc(readLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const resolved = resolveAnyRoute(loc.pathname);

  useEffect(() => {
    const meta = resolved.meta;
    const origin = window.location.origin;
    const canonicalUrl = getCanonicalUrl(resolved.pathname, origin);
    const socialImageUrl = getSocialImageUrl(origin);

    document.title = meta.title;

    const setMetaTag = (selector: string, attrName: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.ogTitle);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.ogDescription);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', socialImageUrl);
    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.ogTitle);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.ogDescription);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', socialImageUrl);

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('mawida-jsonld');
    const schemaScript =
      existingScript instanceof HTMLScriptElement
        ? existingScript
        : document.createElement('script');

    schemaScript.id = 'mawida-jsonld';
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(
      buildStructuredDataGraph(resolved.pathname, origin)
    );

    if (!existingScript) {
      document.head.appendChild(schemaScript);
    }
  }, [resolved]);

  useEffect(() => {
    if (loc.hash) {
      const id = loc.hash.replace(/^#/, '');
      const target = document.getElementById(id);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [loc.pathname, loc.hash, navTick]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F4F6F8] dark:bg-[#0B141B] text-[#172D3A] dark:text-[#EEF4F8] transition-colors duration-150">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#076F85] focus:text-white focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar
          currentPath={resolved.meta.path}
          onNavigate={navigate}
          themeMode={themeMode}
          onThemeChange={setThemeMode}
        />

        <main id="main-content" className="flex-1">
          {resolved.kind === 'static' && resolved.pathname === '/' && (
            <HomePage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/services' && (
            <ServicesPage onNavigate={navigate} activeHash={loc.hash} />
          )}
          {resolved.kind === 'service' && (
            <SingleServicePage service={resolved.service} onNavigate={navigate} />
          )}
          {resolved.kind === 'area' && (
            <AreaMicrositePage area={resolved.area} onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/commercial-laundry' && (
            <CommercialPage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/blog' && (
            <BlogIndexPage onNavigate={navigate} />
          )}
          {resolved.kind === 'article' && (
            <ArticleDetailPage article={resolved.article} onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/book-pickup' && (
            <BookPickupPage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/dry-cleaners-randburg' && (
            <DryCleanersRandburgPage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/about-us' && (
            <AboutPage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/contact' && (
            <ContactPage
              preselectedServiceSlug={loc.serviceParam}
              onNavigate={navigate}
            />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/privacy-policy' && (
            <PrivacyPolicyPage onNavigate={navigate} />
          )}
          {resolved.kind === 'static' && resolved.pathname === '/terms-and-conditions' && (
            <TermsPage onNavigate={navigate} />
          )}
        </main>

        <Footer
          onNavigate={navigate}
          themeMode={themeMode}
          onThemeChange={setThemeMode}
        />
        <MobileActionBar onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
