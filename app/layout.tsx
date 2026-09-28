import type { Metadata } from "next";
import { inter } from "./fonts";
import ThemeRegistry from "./ThemeRegistry";

export const metadata: Metadata = {
  title: "Effort Tracker",
  description: "Record and review how the team spends its working time.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <ThemeRegistry>{children}</ThemeRegistry>
      </body>
    </html>
  );
}
