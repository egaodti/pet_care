import "./globals.css";

export const metadata = {
  title: "Good Company | Everyday Pet Care",
  description: "Everyday care ideas and a daily checklist for your dog or cat.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}
