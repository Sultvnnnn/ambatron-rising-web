import "@fontsource/space-grotesk/latin-500.css";
import "@fontsource/space-grotesk/latin-700.css";
import "./globals.css";

export const viewport = { viewportFit: "cover" };

export const metadata = {
  title: "Ambatron Rising | Pertahanan Pos Merapi",
  description:
    "Pimpin Si Imut, Mas Fuad, dan Mas Faiz menghadapi tiga gelombang serangan di Pos Merapi. Mainkan tower defense 2D ini di browser.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
