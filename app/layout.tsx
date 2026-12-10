import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "./site-ui";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Rafiki Capital | Your Success, Our Purpose",
    template: "%s | Rafiki Capital",
  },
  description: "Personalised microfinance and practical financial guidance for individuals, civil servants and growing businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main id="main" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
