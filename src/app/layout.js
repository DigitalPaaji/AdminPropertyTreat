import "./globals.css";

export const metadata = {
  title: "Property Treat | Admin",
  description: "Property Treat Canada administration panel.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}