import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "دلسا — فروشگاه آنلاین لباس",
  description: "فروشگاه آنلاین لباس با ارسال سریع در سراسر کشور",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-white text-neutral-900 antialiased">{children}</body>
    </html>
  );
}
