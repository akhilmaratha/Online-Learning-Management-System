import "./globals.css";

export const metadata = {
  title: "College LMS",
  description: "Simple college-level LMS built with Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
