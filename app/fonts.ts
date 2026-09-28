import { Inter } from "next/font/google";

// Loaded once here and shared: the root layout (a Server Component) applies
// `inter.className` to <html>, and theme.ts reads `inter.style.fontFamily`
// for MUI's typography - same font, two different consumers, no duplicate
// network request.
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});
