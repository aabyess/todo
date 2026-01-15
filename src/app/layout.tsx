import Header from "@/components/Header";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-white">
        <div className="max-w-6xl mx-auto px-2 bg-red-50">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
