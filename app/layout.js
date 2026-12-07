import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/barlow-condensed/latin-900-italic.css";
import "@fontsource-variable/dm-sans";
import "./globals.css";

export const metadata = {
  title: { default: "Futbolmanía · Juegos de fútbol", template: "%s · Futbolmanía" },
  description: "Juega una tanda de penaltis o crea tu propia ruleta de fútbol en Futbolmanía.",
};

export default function RootLayout({ children }) {
  return <html lang="es"><body>{children}</body></html>;
}
