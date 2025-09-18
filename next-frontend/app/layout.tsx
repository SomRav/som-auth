import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import QueryProvider from "@/context/query-provider";

const dm_sans = DM_Sans({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "SomAuth", template: "%s | SomAuth" },
  description:
    "Educational authentication project showcasing secure user management, MFA, and session handling with Next.js and modern web technologies.",
  keywords: ["authentication", "MFA", "Next.js", "React", "TypeScript"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`bg-background ${dm_sans.className} antialiased`}>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem={false}
            disableTransitionOnChange
          >
            {children}
            <footer className="border-t py-6 mt-auto">
              <div className="container mx-auto px-4">
                <div className="text-center text-sm text-muted-foreground">
                  <p className="mb-2">
                    Built with ❤️ following tutorials from{" "}
                    <a
                      href="https://www.youtube.com/@techwithemmaofficial"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      TechWithEmma
                    </a>
                  </p>
                  <p className="mb-2 italic">
                    This project is created solely for educational and learning
                    purposes.
                  </p>
                  <p>
                    © {new Date().getFullYear()}{" "}
                    <a
                      href="https://github.com/SomRav"
                      className="text-primary hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      SomRav
                    </a>
                    . All rights reserved.
                  </p>
                </div>
              </div>
            </footer>
            <Toaster />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
