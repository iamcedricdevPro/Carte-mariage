import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import "./animations.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const image = `${protocol}://${host}/og.png`;
  const title = "Christian & Anna — 15 novembre 2026";
  const description = "Invitation au mariage de Christian et Anna.";
  return {
    title,
    description,
    openGraph: { title, description, images: [{ url: image, width: 1792, height: 911 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body>{children}</body></html>;
}
