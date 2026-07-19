import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "吴尚峄｜AIGC 导演作品集",
  description: "吴尚峄的导演、AIGC 影像与商业视频作品集。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
