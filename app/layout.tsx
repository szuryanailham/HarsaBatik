import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/jost";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harsa Batik | Batik Modern",
  description: "Temukan kimono, outer, kemeja, dan dress batik bermotif klasik Jawa dengan potongan modern.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="id"><body>{children}</body></html>;
}
