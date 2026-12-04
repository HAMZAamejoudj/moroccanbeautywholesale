import { Inter, Playfair_Display } from "next/font/google";

/** Site fonts, shared by both root layouts ([lang] and the default-English entry routes). */
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
