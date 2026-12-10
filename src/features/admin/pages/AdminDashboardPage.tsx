


import {
  Users,
  GraduationCap,
  UserRound,
  BookOpen,
} from "lucide-react";

const statistics = [
  {
    title: "Total Students",
    value: "1,248",
    description: "Sample student count",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Total Teachers",
    value: "64",
    description: "Sample teacher count",
    icon: Users,
    color: "bg-green-100 text-green-700",
  },
  {
    title: "Total Families",
    value: "980",
    description: "Sample family count",
    icon: UserRound,
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "Total Subjects",
    value: "32",
    description: "Sample subject count",
    icon: BookOpen,
    color: "bg-orange-100 text-orange-700",
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Overview
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Welcome to your school management dashboard.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-gray-900">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={25} />
                </div>
              </div>

              <p className="mt-4 text-xs text-gray-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Welcome section */}
      <div className="rounded-xl bg-blue-700 p-8 text-white">
        <h2 className="text-xl font-bold">
          Manage Your School Efficiently
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-blue-100">
          Manage students, teachers, families, academic activities,
          attendance, examinations and school performance from one place.
        </p>
      </div>
    </div>
  );
}
