import "../styles/globals.css";
import Providers from "../components/Providers";
import IconSprites from "../components/IconSprites";
import ReadingProgress from "../components/ReadingProgress";
import TopBar from "../components/TopBar";
import RouteView from "../components/RouteView";
import Footer from "../components/Footer";
import BottomTabs from "../components/BottomTabs";
import ToTop from "../components/ToTop";
import Toast from "../components/Toast";
import PwaRegister from "../components/PwaRegister";
import NewsUpdateChecker from "../components/NewsUpdateChecker";
import PullRefresh from "../components/PullRefresh";
import { LIVE_AT, getLatestStubs } from "../lib/news";
import { OG_IMAGE, RSS_ALTERNATE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SITE_VERIFICATION, SOCIAL_LINKS } from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "ForzaX – Galatasaray Haberleri", template: "%s · ForzaX" },
  description: SITE_DESCRIPTION,
  keywords: ["Galatasaray", "Galatasaray haberleri", "Okan Buruk", "Osimhen", "U19", "Süper Lig", "transfer"],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "sports",
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
    languages: { "tr-TR": "/", "x-default": "/" },
    types: { "application/rss+xml": RSS_ALTERNATE }
  },
  verification: SITE_VERIFICATION,
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "ForzaX – Galatasaray Haberleri",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE]
  },
  twitter: {
    card: "summary_large_image",
    title: "ForzaX – Galatasaray Haberleri",
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: "/icon-180.png"
  },
  appleWebApp: { capable: true, title: "ForzaX", statusBarStyle: "default" }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "contain",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf5ec" },
    { media: "(prefers-color-scheme: dark)", color: "#171114" }
  ]
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "ForzaX – Galatasaray Haberleri",
      alternateName: ["ForzaX", "@forzagundem"],
      inLanguage: "tr-TR",
      publisher: { "@id": `${SITE_URL}/#publisher` },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/arama?q={search_term_string}` },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#publisher`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      slogan: SITE_DESCRIPTION,
      logo: `${SITE_URL}/icon-512.png`,
      sameAs: SOCIAL_LINKS
    }
  ]
};

const THEME_INIT = `(function(){try{var s=JSON.parse(localStorage.getItem('forzax.set')||'{}');var t=s.theme||'system';var dark=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=dark?'dark':'light';document.documentElement.style.background=dark?'#171114':'#faf5ec';var metas=document.querySelectorAll('meta[name="theme-color"]');metas.forEach(function(m){m.remove();});var meta=document.createElement('meta');meta.name='theme-color';meta.content=dark?'#171114':'#faf5ec';document.head.appendChild(meta);}catch(e){}})();`;

export default async function RootLayout({ children }) {
  const initialNotifs = await getLatestStubs(15).catch(() => null);
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
        <Providers>
          <link rel="preconnect" href="https://hlkiurt3.rocketcdn.com" />
          <link rel="preconnect" href="https://i.ytimg.com" />
          <link rel="preconnect" href="https://www.youtube-nocookie.com" />
          <link rel="preconnect" href="https://upload.wikimedia.org" />
          <IconSprites />
          <ReadingProgress />
          <TopBar initialNotifs={initialNotifs} />
          <main id="main" className="wrap page" tabIndex={-1}>
            <RouteView>{children}</RouteView>
          </main>
          <Footer />
          <BottomTabs />
          <ToTop />
          <Toast />
          <PwaRegister />
          <NewsUpdateChecker currentAt={LIVE_AT} />
          <PullRefresh />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        </Providers>
      </body>
    </html>
  );
}
