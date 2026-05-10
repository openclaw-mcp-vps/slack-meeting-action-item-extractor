import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MeetingBot — Extract Action Items from Slack Automatically",
  description: "AI-powered bot that scans Slack meeting notes, extracts action items, and assigns tasks to team members automatically."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="532e9c34-cad5-4ee0-9c21-d1e5a5e169ff"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
