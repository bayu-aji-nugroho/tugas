import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "E-Learning Bahasa Indonesia — Kisah Itik Buruk Rupa",
  description:
    "Media pembelajaran menyimak cerita fabel untuk siswa Kelas 3 SD. Mata pelajaran Bahasa Indonesia materi menemukan informasi dan pesan moral dari cerita fiksi.",
};

import ClientLayout from "@/components/layout/ClientLayout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
      </head>
      <body className="antialiased">
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
