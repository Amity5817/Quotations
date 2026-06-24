import Link from "next/link";
import { FaHome, FaUsers, FaFileInvoice, FaCog } from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4">
      <h2 className="text-2xl font-bold mb-8">
        Quotation CRM
      </h2>

      <nav className="flex flex-col gap-3">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 p-3 rounded hover:bg-slate-800"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          href="/clients"
          className="flex items-center gap-3 p-3 rounded hover:bg-slate-800"
        >
          <FaUsers />
          Clients
        </Link>

        <Link
          href="/quotations"
          className="flex items-center gap-3 p-3 rounded hover:bg-slate-800"
        >
          <FaFileInvoice />
          Quotations
        </Link>

        <Link
          href="/settings"
          className="flex items-center gap-3 p-3 rounded hover:bg-slate-800"
        >
          <FaCog />
          Settings
        </Link>
      </nav>
    </aside>
  );
}