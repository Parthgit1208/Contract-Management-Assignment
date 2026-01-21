import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Sidebar from "@/components/layout/Sidebar";

export const metadata = {
  title: "Contract Management Platform",
  description: "Frontend assignment – Contract lifecycle management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-emerald-50 text-slate-900">
          {/* Top Nav */}
          <Navbar />

          {/* App Shell */}
          <div className="mx-auto flex max-w-7xl">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 px-6 py-8">
              <div className="rounded-2xl bg-white/80 backdrop-blur shadow-xl border p-6 min-h-[calc(100vh-180px)]">
                {children}
              </div>
            </main>
          </div>

          {/* Footer */}
          <footer className="border-t bg-white/70 backdrop-blur">
            <div className="mx-auto max-w-7xl px-6 py-4 text-xs text-slate-500">
              © {new Date().getFullYear()} Contract Management Platform — Frontend Task
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
