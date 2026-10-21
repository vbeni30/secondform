import { siteBodyHtml } from "./site-body";

export default function Home() {
  return (
    <div
      className="site-root"
      style={{ display: "contents" }}
      dangerouslySetInnerHTML={{ __html: siteBodyHtml }}
      suppressHydrationWarning
    />
  );
}
