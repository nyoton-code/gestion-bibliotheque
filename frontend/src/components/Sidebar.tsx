
import { LayoutDashboard, BookOpen, Library } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r border-[#e9e8e2] p-6">
      <div className="flex items-center gap-3 mb-12">
        <Library size={25} className="text-[#68745b]" />
        <h1 className="text-lg font-bold">BiblioDesk</h1>
      </div>

      <nav className="space-y-2">
        <a className="flex items-center gap-3 p-3 rounded-lg bg-[#68745b]/10 text-[#68745b]">
          <LayoutDashboard size={19} />
          Dashboard
        </a>

        <a className="flex items-center gap-3 p-3 rounded-lg text-[#777970]">
          <BookOpen size={19} />
          Books
        </a>
      </nav>
    </aside>
  );
}
