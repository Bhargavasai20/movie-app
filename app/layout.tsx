import "./globals.css";
import Header from "../components/Header";

export const metadata = {
  title: "Movie App",
  description: "Next.js Movie App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Header />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
