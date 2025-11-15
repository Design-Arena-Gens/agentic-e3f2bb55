import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pinky Finger Warm-Up | Quick Hand Prep",
  description:
    "Warm up a stiff or chilly pinky finger with guided hand heating, mobility drills, and mindful tips designed for typing, music, and other fine-motor work.",
  openGraph: {
    title: "Pinky Finger Warm-Up",
    description:
      "Follow a gentle, science-informed sequence to warm the pinky finger and prep for precise tasks.",
    type: "website",
    url: "https://agentic-e3f2bb55.vercel.app"
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinky Finger Warm-Up",
    description:
      "Simple heat, mobility, and activation drills to get your pinky finger ready for action."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">{children}</div>
      </body>
    </html>
  );
}
