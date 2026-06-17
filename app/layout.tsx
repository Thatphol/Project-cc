import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InviteCard",
  description: "Create and share polished digital invitations with RSVP tracking."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
