import "./globals.css";

import Providers from "@/components/provider";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "Easy Education",
  description: "Courses, Add & Manage - Easy Education",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class">
          <Providers>
            <div className="min-h-screen max-w-7xl mx-auto flex flex-col">
              <Navbar />
              <main>{children}</main>
              <Footer className="bg-base-200 py-6"></Footer>
            </div>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
