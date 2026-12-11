


import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Users,
  CheckCircle,
  XCircle,
  Clock,
  ClipboardCheck,
  Save,
} from "lucide-react";

type AttendanceStatus =
  | "Present"
  | "Absent"
  | "Late"
  | "Excused"
  | "Not Marked";

interface Student {
  id: string;
  studentId: string;
  fullName: string;
  grade: string;
  section: string;
}

interface AttendanceRecord {
  studentId: string;
  date: string;
  status: AttendanceStatus;
}

const students: Student[] = [
  {
    id: "1",
    studentId: "STU-2026-001",
    fullName: "Abebe Kebede",
    grade: "Grade 9",
    section: "A",
  },
  {
    id: "2",
    studentId: "STU-2026-005",
    fullName: "Sara Ahmed",
    grade: "Grade 9",
    section: "A",
  },
  {
    id: "3",
    studentId: "STU-2026-006",
    fullName: "Yohannes Bekele",
    grade: "Grade 9",
    section: "A",
  },
  {
    id: "4",
    studentId: "STU-2026-007",
    fullName: "Rahel Tadesse",
    grade: "Grade 9",
    section: "A",
  },
  {
    id: "5",
    studentId: "STU-2026-008",
    fullName: "Dawit Girma",
    grade: "Grade 9",
    section: "A",
  },
  {
    id: "6",
    studentId: "STU-2026-002",
    fullName: "Meron Alemu",
    grade: "Grade 10",
    section: "B",
  },
  {
    id: "7",
    studentId: "STU-2026-003",
    fullName: "Dawit Tesfaye",
    grade: "Grade 11",
    section: "A",
  },
  {
    id: "8",
    studentId: "STU-2026-004",
    fullName: "Hana Getachew",
    grade: "Grade 12",
    section: "C",
  },
];

const statusOptions: AttendanceStatus[] = [
  "Present",
  "Absent",
  "Late",
  "Excused",
];

const today = new Date().toISOString().split("T")[0];

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedGrade, setSelectedGrade] = useState("Grade 9");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedTerm, setSelectedTerm] = useState("Term 2");
  const [search, setSearch] = useState("");

  const [savedRecords, setSavedRecords] = useState<AttendanceRecord[]>([]);
  const [draftStatuses, setDraftStatuses] = useState<
    Record<string, AttendanceStatus>
  >({});

  const classStudents = useMemo(
    () =>
      students.filter(
        (student) =>
          student.grade === selectedGrade &&
          student.section === selectedSection
      ),
    [selectedGrade, selectedSection]
  );

  // Load previously saved attendance when the class or date changes.
  useEffect(() => {
    const savedStatuses: Record<string, AttendanceStatus> = {};

    classStudents.forEach((student) => {
      const record = savedRecords.find(
        (item) =>
          item.studentId === student.id &&
          item.date === selectedDate
      );

      savedStatuses[student.id] = record?.status ?? "Not Marked";
    });

    setDraftStatuses(savedStatuses);
  }, [classStudents, selectedDate, savedRecords]);

  const filteredStudents = classStudents.filter((student) => {
    const searchValue = search.toLowerCase();

    return (
      student.fullName.toLowerCase().includes(searchValue) ||
      student.studentId.toLowerCase().includes(searchValue)
    );
  });

  const getStatus = (studentId: string): AttendanceStatus =>
    draftStatuses[studentId] ?? "Not Marked";

  const countStatus = (status: AttendanceStatus) =>
    classStudents.filter(
      (student) => getStatus(student.id) === status
    ).length;

  const markedCount =
    countStatus("Present") +
    countStatus("Absent") +
    countStatus("Late") +
    countStatus("Excused");

  const handleStatusChange = (
    studentId: string,
    status: AttendanceStatus
  ) => {
    setDraftStatuses((current) => ({
      ...current,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = () => {
    if (markedCount !== classStudents.length) {
      const confirmed = window.confirm(
        "Some students have not been marked. Do you want to save the marked attendance anyway?"
      );

      if (!confirmed) return;
    }

    const newRecords: AttendanceRecord[] = classStudents
      .filter((student) => getStatus(student.id) !== "Not Marked")
      .map((student) => ({
        studentId: student.id,
        date: selectedDate,
        status: getStatus(student.id),
      }));

    setSavedRecords((current) => [
      ...current.filter(
        (record) =>
          !newRecords.some(
            (newRecord) =>
              newRecord.studentId === record.studentId &&
              newRecord.date === record.date
          )
      ),
      ...newRecords,
    ]);

    alert("Attendance saved successfully!");
  };

  const sections = [
    ...new Set(
      students
        .filter((student) => student.grade === selectedGrade)
        .map((student) => student.section)
    ),
  ];

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Attendance Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Monitor student attendance and manage daily class records.
          </p>
        </div>

        <button
          onClick={handleSaveAttendance}
          disabled={classStudents.length === 0 || markedCount === 0}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Save size={18} />
          Save Attendance
        </button>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-gray-900">
          Select Class and Date
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterField label="Attendance Date">
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
              className="attendance-input"
            />
          </FilterField>

          <FilterField label="Academic Term">
            <select
              value={selectedTerm}
              onChange={(event) => setSelectedTerm(event.target.value)}
              className="attendance-input"
            >
              <option>Term 1</option>
              <option>Term 2</option>
              <option>Term 3</option>
            </select>
          </FilterField>

          <FilterField label="Grade">
            <select
              value={selectedGrade}
              onChange={(event) => {
                setSelectedGrade(event.target.value);
                setSelectedSection("");
              }}
              className="attendance-input"
            >
              <option>Grade 9</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </FilterField>

          <FilterField label="Section">
            <select
              value={selectedSection}
              onChange={(event) => setSelectedSection(event.target.value)}
              className="attendance-input"
            >
              {sections.map((section) => (
                <option key={section} value={section}>
                  Section {section}
                </option>
              ))}
            </select>
          </FilterField>
        </div>
      </div>

      {/* Attendance statistics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={classStudents.length}
          icon={<Users size={21} />}
          color="bg-blue-100 text-blue-700"
        />

        <StatCard
          title="Present"
          value={countStatus("Present")}
          icon={<CheckCircle size={21} />}
          color="bg-green-100 text-green-700"
        />

        <StatCard
          title="Absent"
          value={countStatus("Absent")}
          icon={<XCircle size={21} />}
          color="bg-red-100 text-red-700"
        />

        <StatCard
          title="Late / Excused"
          value={countStatus("Late") + countStatus("Excused")}
          icon={<Clock size={21} />}
          color="bg-orange-100 text-orange-700"
        />
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Attendance Progress
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {markedCount} of {classStudents.length} students marked
            </p>
          </div>

          <span className="text-lg font-bold text-blue-700">
            {classStudents.length > 0
              ? Math.round((markedCount / classStudents.length) * 100)
              : 0}%
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-blue-700 transition-all"
            style={{
              width: `${
                classStudents.length > 0
                  ? (markedCount / classStudents.length) * 100
                  : 0
              }%`,
            }}
          />
        </div>
      </div>

      {/* Student attendance table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-gray-900">
              Grade {selectedGrade.replace("Grade ", "")} - Section{" "}
              {selectedSection}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Mark attendance for each student.
            </p>
          </div>

          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search student..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-187.5 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Grade / Section</th>
                <th className="px-5 py-4">Attendance Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {student.fullName.charAt(0)}
                      </div>
                      <span className="font-semibold text-gray-900">
                        {student.fullName}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {student.studentId}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {student.grade} - {student.section}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={getStatus(student.id)}
                      onChange={(event) =>
                        handleStatusChange(
                          student.id,
                          event.target.value as AttendanceStatus
                        )
                      }
                      className={`rounded-lg border px-3 py-2 text-sm font-medium outline-none ${
                        getStatus(student.id) === "Present"
                          ? "border-green-200 bg-green-50 text-green-700"
                          : getStatus(student.id) === "Absent"
                            ? "border-red-200 bg-red-50 text-red-700"
                            : getStatus(student.id) === "Late"
                              ? "border-orange-200 bg-orange-50 text-orange-700"
                              : getStatus(student.id) === "Excused"
                                ? "border-blue-200 bg-blue-50 text-blue-700"
                                : "border-gray-300 bg-white text-gray-600"
                      }`}
                    >
                      <option value="Not Marked">Not Marked</option>
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-12 text-center">
                    <ClipboardCheck
                      size={36}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 font-medium text-gray-700">
                      No students found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try another search or select a different class.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-gray-500">
            <CalendarDays size={14} className="mr-1 inline" />
            Attendance date: {selectedDate}
          </p>

          <button
            onClick={handleSaveAttendance}
            disabled={classStudents.length === 0 || markedCount === 0}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            Save Records
          </button>
        </div>
      </div>
    </div>
  );
}

function FilterField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-3 ${color}`}>{icon}</div>
      </div>
      <p className="mt-3 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
