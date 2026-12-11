


import { useMemo, useState } from "react";
import {
  Users,
  GraduationCap,
  ClipboardCheck,
  TrendingUp,
  Download,
  Search,
  FileText,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

type ReportCategory =
  | "All"
  | "Students"
  | "Attendance"
  | "Examinations"
  | "Teachers";

interface ReportRecord {
  id: number;
  title: string;
  category: Exclude<ReportCategory, "All">;
  grade: string;
  date: string;
  description: string;
}

const attendanceData = [
  { day: "Mon", present: 920, absent: 80 },
  { day: "Tue", present: 950, absent: 50 },
  { day: "Wed", present: 900, absent: 100 },
  { day: "Thu", present: 970, absent: 30 },
  { day: "Fri", present: 940, absent: 60 },
];

const performanceData = [
  { grade: "Grade 9", average: 72 },
  { grade: "Grade 10", average: 78 },
  { grade: "Grade 11", average: 75 },
  { grade: "Grade 12", average: 82 },
];

const studentStatusData = [
  { name: "Active", value: 1120 },
  { name: "Graduated", value: 90 },
  { name: "Transferred", value: 25 },
  { name: "Archived", value: 13 },
];

const statusColors = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#9ca3af",
];

const initialReports: ReportRecord[] = [
  {
    id: 1,
    title: "Student Enrollment Report",
    category: "Students",
    grade: "All Grades",
    date: "2026-12-10",
    description: "Summary of student enrollment and status.",
  },
  {
    id: 2,
    title: "Weekly Attendance Report",
    category: "Attendance",
    grade: "Grade 9",
    date: "2026-12-09",
    description: "Weekly student attendance summary.",
  },
  {
    id: 3,
    title: "Examination Performance Report",
    category: "Examinations",
    grade: "Grade 10",
    date: "2026-12-08",
    description: "Student examination performance summary.",
  },
  {
    id: 4,
    title: "Teacher Information Report",
    category: "Teachers",
    grade: "All Grades",
    date: "2026-12-07",
    description: "Teacher information and employment status.",
  },
];

export default function ReportsPage() {
  const [category, setCategory] =
    useState<ReportCategory>("All");

  const [selectedGrade, setSelectedGrade] =
    useState("All Grades");

  const [search, setSearch] = useState("");

  const filteredReports = useMemo(() => {
    return initialReports.filter((report) => {
      const matchesCategory =
        category === "All" || report.category === category;

      const matchesGrade =
        selectedGrade === "All Grades" ||
        report.grade === selectedGrade ||
        report.grade === "All Grades";

      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesGrade && matchesSearch;
    });
  }, [category, selectedGrade, search]);

  const handleExport = (report: ReportRecord) => {
    const content = [
      "School Management System - Report",
      `Report: ${report.title}`,
      `Category: ${report.category}`,
      `Grade: ${report.grade}`,
      `Date: ${report.date}`,
      `Description: ${report.description}`,
      "",
      "Note: This is a demonstration report.",
    ].join("\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `${report.title.replace(/\s+/g, "-")}.txt`;

    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportStudentSummary = () => {
    const csv = [
      ["Student Status", "Number of Students"],
      ...studentStatusData.map((item) => [item.name, item.value]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "student-summary.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor school activities and academic performance.
          </p>
        </div>

        <button
          onClick={handleExportStudentSummary}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Download size={18} />
          Export Student Summary
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Students"
          value="1,248"
          subtitle="Across Grades 9–12"
          icon={<GraduationCap size={22} />}
          color="blue"
        />

        <SummaryCard
          title="Total Teachers"
          value="64"
          subtitle="Active teaching staff"
          icon={<Users size={22} />}
          color="green"
        />

        <SummaryCard
          title="Attendance Rate"
          value="92%"
          subtitle="Illustrative weekly average"
          icon={<ClipboardCheck size={22} />}
          color="purple"
        />

        <SummaryCard
          title="Academic Average"
          value="76.8%"
          subtitle="Illustrative school average"
          icon={<TrendingUp size={22} />}
          color="orange"
        />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Report Category
            </label>

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as ReportCategory)
              }
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Reports</option>
              <option value="Students">Students</option>
              <option value="Attendance">Attendance</option>
              <option value="Examinations">Examinations</option>
              <option value="Teachers">Teachers</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Grade
            </label>

            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option>All Grades</option>
              <option>Grade 9</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Search Reports
            </label>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search report..."
                className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Attendance Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Weekly Attendance
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Present and absent students by day.
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="present"
                  name="Present"
                  fill="#2563eb"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="absent"
                  name="Absent"
                  fill="#ef4444"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-5">
            <h2 className="font-semibold text-gray-800">
              Academic Performance
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Average examination performance by grade.
            </p>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="grade" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, "Average"]} />
                <Bar
                  dataKey="average"
                  name="Average"
                  fill="#16a34a"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Student Status */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-1">
          <h2 className="font-semibold text-gray-800">
            Student Status
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Distribution by student status.
          </p>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={studentStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  label
                >
                  {studentStatusData.map((item, index) => (
                    <Cell
                      key={item.name}
                      fill={statusColors[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Reports Table */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white xl:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-200 p-5">
            <div>
              <h2 className="font-semibold text-gray-800">
                Available Reports
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View and export school reports.
              </p>
            </div>

            <FileText className="text-blue-600" size={22} />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-162.5 text-left text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Report</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 font-semibold">Grade</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 text-right font-semibold">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {filteredReports.map((report) => (
                  <tr key={report.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-800">
                        {report.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {report.description}
                      </p>
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {report.category}
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {report.grade}
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {report.date}
                    </td>

                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleExport(report)}
                        className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Download size={16} />
                        Export
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredReports.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-gray-500"
                    >
                      No reports found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple" | "orange";
}

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  color,
}: SummaryCardProps) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">
            {value}
          </h3>
          <p className="mt-1 text-xs text-gray-500">{subtitle}</p>
        </div>

        <div className={`rounded-lg p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
