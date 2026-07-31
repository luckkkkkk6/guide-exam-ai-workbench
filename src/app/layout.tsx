import type { Metadata } from "next";
import "./globals.css";
import { SideDrawer } from "@/components/SideDrawer";

export const metadata: Metadata = {
  title: "导游资格考试AI备考工作台",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>
        {children}
        <SideDrawer />
      </body>
    </html>
  );
}
