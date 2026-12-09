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

export const metadata = {
  title: { default: "ForzaX – Galatasaray Haberleri", template: "%s · ForzaX" },
  description: "Galatasaray A takımı ve U19 futbol haberleri; reklamsız, sade ve çevrimdışı okuma desteğiyle.",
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
  viewportFit: "cover",
  themeColor: "#f6f6f4"
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body>
        <Providers>
          <IconSprites />
          <ReadingProgress />
          <TopBar />
          <main id="main" className="wrap page" tabIndex={-1}>
            <RouteView>{children}</RouteView>
          </main>
          <Footer />
          <BottomTabs />
          <ToTop />
          <Toast />
          <PwaRegister />
        </Providers>
      </body>
    </html>
  );
}
