import Navbar from "@/components/Navbar";
import { ui } from "@clerk/ui";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";

// optimize SEO and performance
const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  metadataBase: new URL("http://localhost:3000"), // Thay bằng domain thật khi deploy (vd: https://mywebsite.com)
  title: {
    template: "%s | Next.js App",
    default: "Next.js App - Ứng dụng hiện đại",
  },
  description:
    "A demo of Next.js 13.4 with the new App Router. Tối ưu trải nghiệm và SEO.",
  keywords: ["Next.js", "React", "JavaScript", "SEO", "Web Development"],
  authors: [{ name: "Admin" }],
  creator: "Admin",
  openGraph: {
    title: "Next.js App - Ứng dụng hiện đại",
    description:
      "Khám phá Next.js App Router với trải nghiệm người dùng tuyệt vời.",
    url: "/",
    siteName: "Next.js App",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Next.js App",
    description:
      "Khám phá Next.js App Router với trải nghiệm người dùng tuyệt vời.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <ClerkProvider ui={ui}>
      <html lang="en">
        <body className={inter.className} suppressHydrationWarning={true}>
          <Navbar />
          {/* Containner the router component , i.e.. , home route */}
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
