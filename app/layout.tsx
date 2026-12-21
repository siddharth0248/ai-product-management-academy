import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AI Product Management Academy",
  description: "A practical, project-based learning path for aspiring AI Product Managers."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
