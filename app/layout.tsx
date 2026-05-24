import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://picktoon.app"),
  title: "PickToon Lab",
  description: "외부 웹게임을 소개하고 바로 연결하는 PickToon 플랫폼",
  icons: {
    icon: "/brand/icon.png",
    apple: "/brand/icon.png"
  }
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps): JSX.Element {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
