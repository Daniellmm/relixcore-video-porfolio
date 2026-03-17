import "./globals.css";

export const metadata = {
  title: "RelixCore — Premium Video Editing for Creators & Agencies",
  description:
    "RelixCore is a B2B video editing team helping cinematographers, content creators, and agencies transform raw footage into cinematic masterpieces. Color grading, motion graphics, and post-production.",
  keywords: "video editing, color grading, motion graphics, post-production, B2B, cinematography",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
