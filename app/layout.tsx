export const dynamic = "force-dynamic";

import "./globals.css";
import type { Metadata } from "next";

// Correct paths based on your folder structure
import SessionProvider from "@/components/SessionProvider";
import NavBar from "@/app/components/NavBar";
import { ToastProvider } from "@/app/components/ui/Toast";
import { ModalProvider } from "@/app/context/ModalContext";
import SignInModal from "@/app/components/SignInModal";


export const metadata: Metadata = {
  title: "LetsGoPlaces – Calm, Smart Travel Planning",
  description:
    "A calm, stylish travel companion that quietly builds beautiful itineraries for the way you travel.",
  manifest: "/manifest.webmanifest",
  themeColor: "#000000",
  appleWebApp: { capable: true, title: "LetsGoPlaces" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-black text-white antialiased">
          <SessionProvider>
            <ToastProvider>
              <ModalProvider>
                <div className="min-h-screen flex flex-col">

                  {/* Global NavBar */}
                  <NavBar />

                  {/* Page content */}
                  {(process.env.NEXT_PUBLIC_MOCK_MODE==="true")&&<div className="bg-amber-400 text-black text-center text-xs font-semibold px-4 py-2">Internal mock build — dummy AI, billing, maps, email and reviews. Not live.</div>}<main className="flex-1">{children}</main>

                  {/* Footer */}
                  <footer className="border-t border-white/10 bg-black/90">
                    <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
                      <p>
                        © {new Date().getFullYear()} LetsGoPlaces. All rights reserved.
                      </p>
                      <p className="flex gap-4"><a href="/privacy">Privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><a href="/refunds">Refunds</a></p>
                    </div>
                  </footer>

                </div>

                {/* Global Sign-In Modal */}
                <SignInModal /><script dangerouslySetInnerHTML={{__html:"if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}))}"}} />
              </ModalProvider>
            </ToastProvider>
          </SessionProvider>
      </body>
    </html>
  );
}
