


import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  // UserRound,
  BookOpen,
  ClipboardCheck,
  FileText,
  CalendarDays,
  Wallet,
  BarChart3,
  Settings,
  FileSpreadsheet,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", 
    icon: LayoutDashboard, 
    path: "/admin/dashboard", active: true 
  },
  {
  name: "Students",
  icon: GraduationCap,
  path: "/admin/students",
},
  {
  name: "Teachers",
  icon: Users,
  path: "/admin/teachers",
},
{
  name: "Families",
  icon: Users,
  path: "/admin/families",
},
  {
  name: "Academics",
  icon: BookOpen,
  path: "/admin/academics",
},
 {
  name: "Attendance",
  icon: ClipboardCheck,
  path: "/admin/attendance",
},
  {
  name: "Examinations",
  icon: FileText,
  path: "/admin/examinations",
},

{
  name: "Exam Marks",
  icon: FileSpreadsheet,
  path: "/admin/exam-marks",
},

{
  name: "Results",
  icon: BarChart3,
  path: "/admin/results",
},
  {
  name: "Timetable",
  icon: CalendarDays,
  path: "/admin/timetable",
},
  {
  name: "Fees & Payments",
  icon: Wallet,
  path: "/admin/fees-payments",
},
  {
  name: "Reports",
  icon: BarChart3,
  path: "/admin/reports",
},
 {
  name: "Settings",
  icon: Settings,
  path: "/admin/settings",
},
];

export default function AdminSidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-slate-900 text-white">
      {/* Logo */}
      <div className="border-b border-slate-700 px-6 py-6">
        <h1 className="text-2xl font-bold">EduManage</h1>
        <p className="mt-1 text-sm text-slate-400">
          School Management System
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Main Menu
        </p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          if (item.path) {
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {item.name}
              </NavLink>
            );
          }

          return (
            <div
              key={item.name}
              className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-500"
              title="Coming soon"
            >
              <Icon size={19} />
              {item.name}
              <span className="ml-auto text-xs">Soon</span>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-slate-700 px-6 py-4">
        <p className="text-xs text-slate-400">
          © 2026 EduManage
        </p>
      </div>
    </aside>
  );
}
