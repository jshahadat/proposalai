import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { LayoutDashboard, FileText, Users } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 md:flex-row">
      {/* Mobile Top Nav */}
      <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-base font-semibold text-gray-900">PropFlow</h1>
        </div>
        <UserButton />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-56 bg-white border-r border-gray-200 flex-col min-h-screen">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-lg font-semibold text-gray-900">PropFlow</h1>
          <p className="text-xs text-gray-500">AI Proposals</p>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
          >
            Dashboard
          </Link>
          <Link
            href="/proposals"
            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
          >
            Proposals
          </Link>
          <Link
            href="/clients"
            className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-gray-100"
          >
            Clients
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <UserButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 md:p-6">{children}</div>
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-gray-200 bg-white py-2 md:hidden">
        <Link
          href="/dashboard"
          className="flex flex-col items-center gap-1 px-4 py-1 text-xs text-gray-600 transition-colors hover:text-blue-600"
        >
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link
          href="/proposals"
          className="flex flex-col items-center gap-1 px-4 py-1 text-xs text-gray-600 transition-colors hover:text-blue-600"
        >
          <FileText size={20} />
          <span>Proposals</span>
        </Link>

        <Link
          href="/clients"
          className="flex flex-col items-center gap-1 px-4 py-1 text-xs text-gray-600 transition-colors hover:text-blue-600"
        >
          <Users size={20} />
          <span>Clients</span>
        </Link>
      </div>
    </div>
  );
}
