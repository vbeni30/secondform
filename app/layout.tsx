import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Second Form — A better next chapter for your website",
  description:
    "Thoughtful website redesigns for businesses ready for their next chapter. Explore a before-and-after concept from Second Form.",
  robots: { index: false, follow: false },
  icons: { icon: { url: "/assets/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  themeColor: "#f4f2eb",
};

const enquiryFormEndpoint =
  process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT?.trim() ?? "";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="second-form-enquiry-endpoint"
          content={enquiryFormEndpoint}
        />
        <link
          rel="preload"
          href="/assets/dm-sans-regular.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/instrument-serif-italic.ttf"
          as="font"
          type="font/ttf"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/courtyard.jpg"
          as="image"
          fetchPriority="high"
        />
        {/* Original buildless CSS kept in /public to preserve paths and animation behavior. */}
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/styles.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/film.css" />
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link rel="stylesheet" href="/sections.css" />
      </head>
      <body>
        {children}
        <Script src="/app.js" strategy="afterInteractive" />
        <Script src="/film.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
