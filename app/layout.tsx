import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "吴尚峄｜导演与影像作品集",
  description: "吴尚峄，深圳导演与影像创作者。作品涵盖 AIGC 叙事、商业影像、实拍剧情与产品内容，具备从创意、拍摄到剪辑调色的全流程制作经验。",
  keywords: ["吴尚峄", "导演", "AIGC 导演", "影像创作", "摄影", "剪辑", "调色", "深圳"],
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
