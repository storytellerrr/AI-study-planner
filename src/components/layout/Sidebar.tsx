"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LuLayoutDashboard,
  LuCalendarDays,
  LuBookOpen,
  LuBrain,
  LuLayers,
  LuFileText,
  LuPenTool,
  LuChartBar,
  LuSettings,
  LuMessageSquare,
  LuGraduationCap,
} from "react-icons/lu";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LuLayoutDashboard },
  { name: "Study Plan", href: "/study-plan", icon: LuCalendarDays },
  { name: "Subjects", href: "/subjects", icon: LuBookOpen },
  { name: "Quizzes", href: "/quizzes", icon: LuBrain },
  { name: "Flashcards", href: "/flashcards", icon: LuLayers },
  { name: "Notes", href: "/notes", icon: LuFileText },
  { name: "Written Tests", href: "/tests", icon: LuPenTool },
  { name: "Analytics", href: "/analytics", icon: LuChartBar },
  { name: "AI Assistant", href: "/dashboard?assistant=open", icon: LuMessageSquare },
  { name: "Settings", href: "/settings", icon: LuSettings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-gray-200 bg-white">
      <div className="flex h-16 items-center gap-2 border-b border-gray-200 px-6">
        <LuGraduationCap className="h-7 w-7 text-indigo-600" />
        <span className="text-lg font-bold text-gray-900">StudyAI</span>
      </div>
      <nav className="mt-4 space-y-1 px-3">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname?.startsWith(item.href.split("?")[0] + "/");
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className={cn("h-5 w-5", isActive ? "text-indigo-600" : "text-gray-400")} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
