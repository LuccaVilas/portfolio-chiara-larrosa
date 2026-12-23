import { Hanken_Grotesk, Tenor_Sans } from "next/font/google";

const display = Tenor_Sans({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
});

const text = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
});

export const fontVariables = `${display.variable} ${text.variable}`;
