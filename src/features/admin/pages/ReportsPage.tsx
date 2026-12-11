
import { useMemo, useState } from "react";
import {
  Download,
  Search,
  Users,
  GraduationCap,
  ClipboardCheck,
  TrendingUp,
  Wallet,
  AlertCircle,
  FileText,
  Receipt,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type ReportCategory =
  | "All"
  | "Students"
  | "Attendance"
  | "Examinations"
  | "Teachers"
  | "Finance";

interface Report {
  id: string;
  title: string;
  category: Exclude<ReportCategory, "All">;
  description: string;
}

const reports: Report[] = [
  {
    id: "RPT-001",
    title: "Student Enrollment Report",
    category: "Students",
    description: "Summary of enrolled students by grade.",
  },
  {
    id: "RPT-002",
    title: "Student Status Report",
    category: "Students",
    description: "Active, graduated, transferred and archived students.",
  },
  {
    id: "RPT-003",
    title: "Weekly Attendance Report",
    category: "Attendance",
    description: "Weekly student attendance statistics.",
  },
  {
    id: "RPT-004",
    title: "Examination Performance Report",
    category: "Examinations",
    description: "Academic performance by grade.",
  },
  {
    id: "RPT-005",
    title: "Teacher Information Report",
    category: "Teachers",
    description: "Teacher information and staff statistics.",
  },
  {
    id: "RPT-006",
    title: "Fee Collection Report",
    category: "Finance",
    description: "Expected fees compared with collected fees.",
  },
  {
    id: "RPT-007",
    title: "Outstanding Balance Report",
    category: "Finance",
    description: "Students with unpaid or partially paid fees.",
  },
  {
    id: "RPT-008",
    title: "Payment History Report",
    category: "Finance",
    description: "Recorded student payments and payment methods.",
  },
];

const attendanceData = [
  { day: "Mon", present: 1100, absent: 100 },
  { day: "Tue", present: 1120, absent: 80 },
  { day: "Wed", present: 1080, absent: 120 },
  { day: "Thu", present: 1140, absent: 60 },
  { day: "Fri", present: 1110, absent: 90 },
];

const academicData = [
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

const feeCollectionData = [
  { grade: "Grade 9", collected: 180000, outstanding: 50000 },
  { grade: "Grade 10", collected: 160000, outstanding: 60000 },
  { grade: "Grade 11", collected: 150000, outstanding: 55000 },
  { grade: "Grade 12", collected: 130000, outstanding: 65000 },
];

const paymentMethodData = [
  { name: "Cash", value: 280 },
  { name: "Bank Transfer", value: 85 },
  { name: "Mobile Banking", value: 55 },
];

const financialSummary = {
  expected: 850000,
  collected: 620000,
  outstanding: 230000,
  payments: 420,
};

const recentPayments = [
  {
    id: "PAY-001",
    student: "Abebe Kebede",
    grade: "Grade 9",
    amount: 500,
    method: "Cash",
    date: "2026-12-01",
  },
  {
    id: "PAY-002",
    student: "Meron Alemu",
    grade: "Grade 10",
    amount: 300,
    method: "Bank Transfer",
    date: "2026-12-03",
  },
  {
    id: "PAY-003",
    student: "Hana Getachew",
    grade: "Grade 12",
    amount: 300,
    method: "Mobile Banking",
    date: "2026-12-05",
  },
];

const formatMoney = (amount: number) =>
  `ETB ${amount.toLocaleString("en-ET")}`;

const downloadCsv = (filename: string, content: string) => {
  const blob = new Blob([content], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
};

export default function ReportsPage() {
  const [category, setCategory] =
    useState<ReportCategory>("All");

  const [selectedGrade, setSelectedGrade] =
    useState("All Grades");

  const [search, setSearch] = useState("");

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const matchesCategory =
        category === "All" || report.category === category;

      const matchesSearch =
        report.title.toLowerCase().includes(search.toLowerCase()) ||
        report.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const displayedFeeData =
    selectedGrade === "All Grades"
      ? feeCollectionData
      : feeCollectionData.filter(
          (item) => item.grade === selectedGrade
        );

  const totalStudents = 1248;
  const totalTeachers = 64;
  const attendanceRate = 92;
  const academicAverage = 76.8;

  const exportStudentSummary = () => {
    const content = [
      "Report,Value",
      `Total Students,${totalStudents}`,
      `Total Teachers,${totalTeachers}`,
      `Attendance Rate,${attendanceRate}%`,
      `Academic Average,${academicAverage}%`,
      "",
      "Student Status,Count",
      ...studentStatusData.map(
        (item) => `${item.name},${item.value}`
      ),
    ].join("\n");

    downloadCsv("student-summary-report.csv", content);
  };

  const exportFinancialReport = () => {
    const content = [
      "Financial Report,Amount",
      `Total Expected Fees,${financialSummary.expected}`,
      `Total Collected Fees,${financialSummary.collected}`,
      `Outstanding Balance,${financialSummary.outstanding}`,
      `Number of Payments,${financialSummary.payments}`,
      "",
      "Grade,Collected,Outstanding",
      ...feeCollectionData.map(
        (item) =>
          `${item.grade},${item.collected},${item.outstanding}`
      ),
      "",
      "Student,Grade,Amount,Method,Date",
      ...recentPayments.map(
        (payment) =>
          `${payment.student},${payment.grade},${payment.amount},${payment.method},${payment.date}`
      ),
    ].join("\n");

    downloadCsv("financial-report.csv", content);
  };

  const exportReport = (report: Report) => {
    if (report.category === "Finance") {
      exportFinancialReport();
      return;
    }

    if (report.category === "Students") {
      exportStudentSummary();
      return;
    }

    const content = [
      `Report: ${report.title}`,
      `Category: ${report.category}`,
      `Description: ${report.description}`,
      "",
      "This report currently contains demonstration data.",
    ].join("\n");

    downloadCsv(
      `${report.title.toLowerCase().replaceAll(" ", "-")}.csv`,
      content
    );
  };

  const statCards = [
    {
      title: "Total Students",
      value: totalStudents.toLocaleString(),
      icon: GraduationCap,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Teachers",
      value: totalTeachers.toString(),
      icon: Users,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Attendance Rate",
      value: `${attendanceRate}%`,
      icon: ClipboardCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Academic Average",
      value: `${academicAverage}%`,
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const financialCards = [
    {
      title: "Total Expected Fees",
      value: formatMoney(financialSummary.expected),
      icon: Wallet,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Collected",
      value: formatMoney(financialSummary.collected),
      icon: TrendingUp,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Outstanding Balance",
      value: formatMoney(financialSummary.outstanding),
      icon: AlertCircle,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Payments Received",
      value: financialSummary.payments.toString(),
      icon: Receipt,
      color: "bg-purple-100 text-purple-600",
    },
  ];

  const collectionPercentage =
    (financialSummary.collected / financialSummary.expected) * 100;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor school performance, student activities and financial records.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={exportStudentSummary}
            className="flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Download size={17} />
            Student Report
          </button>

          <button
            onClick={exportFinancialReport}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Download size={17} />
            Financial Report
          </button>
        </div>
      </div>

      {/* School Statistics */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          School Overview
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>
                  <div className={`rounded-lg p-2 ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-3 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Statistics */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Financial Overview
            </h2>
            <p className="text-sm text-gray-500">
              School fee collection and payment performance.
            </p>
          </div>

          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
            2018 E.C.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {financialCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    {stat.title}
                  </p>
                  <div className={`rounded-lg p-2 ${stat.color}`}>
                    <Icon size={20} />
                  </div>
                </div>

                <h3 className="mt-3 text-xl font-bold text-gray-800">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-gray-200 bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold text-gray-800">
              Overall Fee Collection
            </h3>
            <span className="text-sm font-semibold text-green-600">
              {collectionPercentage.toFixed(1)}% collected
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full bg-green-500"
              style={{ width: `${collectionPercentage}%` }}
            />
          </div>

          <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-gray-500">
            <span>
              Collected: {formatMoney(financialSummary.collected)}
            </span>
            <span>
              Remaining: {formatMoney(financialSummary.outstanding)}
            </span>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Attendance Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-1 font-semibold text-gray-800">
            Weekly Attendance
          </h2>
          <p className="mb-5 text-sm text-gray-500">
            Present and absent students during the week.
          </p>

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
                  fill="#16A34A"
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="absent"
                  name="Absent"
                  fill="#EF4444"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic Chart */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-1 font-semibold text-gray-800">
            Academic Performance
          </h2>
          <p className="mb-5 text-sm text-gray-500">
            Average examination performance by grade.
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={academicData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="grade" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar
                  dataKey="average"
                  name="Average Mark (%)"
                  fill="#3B82F6"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Student Status */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-1 font-semibold text-gray-800">
            Student Status Distribution
          </h2>
          <p className="mb-4 text-sm text-gray-500">
            Current student lifecycle status.
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={studentStatusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {studentStatusData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={
                        ["#16A34A", "#3B82F6", "#F59E0B", "#9CA3AF"][
                          index
                        ]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h2 className="mb-1 font-semibold text-gray-800">
            Payment Methods
          </h2>
          <p className="mb-4 text-sm text-gray-500">
            Distribution of recorded payment methods.
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={paymentMethodData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={95}
                  label
                >
                  {paymentMethodData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={
                        ["#3B82F6", "#16A34A", "#F59E0B"][index]
                      }
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Fee Collection by Grade */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">
              Fee Collection by Grade
            </h2>
            <p className="text-sm text-gray-500">
              Compare collected and outstanding fees.
            </p>
          </div>

          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
          >
            <option>All Grades</option>
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </select>
        </div>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={displayedFeeData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="grade" />
              <YAxis />
              <Tooltip
                formatter={(value) => formatMoney(Number(value))}
              />
              <Legend />
              <Bar
                dataKey="collected"
                name="Collected"
                fill="#16A34A"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="outstanding"
                name="Outstanding"
                fill="#F59E0B"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Payments */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-gray-800">
              Recent Payments
            </h2>
            <p className="text-sm text-gray-500">
              Recently recorded student payments.
            </p>
          </div>

          <button
            onClick={exportFinancialReport}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
          >
            <Download size={16} />
            Export
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Payment ID</th>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Grade</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Method</th>
                <th className="px-5 py-4">Date</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {recentPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-medium text-gray-700">
                    {payment.id}
                  </td>
                  <td className="px-5 py-4 text-gray-800">
                    {payment.student}
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    {payment.grade}
                  </td>
                  <td className="px-5 py-4 font-semibold text-green-600">
                    {formatMoney(payment.amount)}
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    {payment.method}
                  </td>
                  <td className="px-5 py-4 text-gray-600">
                    {payment.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Available Reports */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-5">
          <h2 className="font-semibold text-gray-800">
            Available Reports
          </h2>
          <p className="text-sm text-gray-500">
            Find and export reports from different school modules.
          </p>
        </div>

        <div className="mb-5 flex flex-col gap-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                "All",
                "Students",
                "Attendance",
                "Examinations",
                "Teachers",
                "Finance",
              ] as ReportCategory[]
            ).map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  category === item
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className="flex flex-col gap-3 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <FileText size={20} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    {report.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    {report.description}
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600">
                    {report.category}
                  </span>
                </div>
              </div>

              <button
                onClick={() => exportReport(report)}
                className="flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Download size={16} />
                Export
              </button>
            </div>
          ))}

          {filteredReports.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-500">
              No reports found.
            </p>
          )}
        </div>
      </div>

      <p className="text-xs text-gray-400">
        Note: All figures currently shown are illustrative demonstration
        data. They will be replaced with actual school records when the
        backend is connected.
      </p>
    </div>
  );
}
