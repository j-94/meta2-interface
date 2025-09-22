import "@/styles/globals.css";
import "@/styles/tokens.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Meta² Interface",
  description: "Living interface for Meta² development flows"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
