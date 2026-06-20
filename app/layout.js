import "./globals.css";

export const metadata = {
  title: "Muhammad Bilal | Senior Full-Stack Engineer Portfolio",
  description:
    "Muhammad Bilal — Senior Full-Stack Engineer with 8+ years of experience building and shipping complete web applications with React, Next.js, React Native, Node.js, Python (FastAPI) and Go across fintech, blockchain, AI and eCommerce.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
