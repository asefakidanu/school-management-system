



import { useMemo, useState } from "react";
import {
  Search,
  Save,
  ClipboardList,
  Users,
//   Award,
  Calculator,
} from "lucide-react";

type MarkStatus = "Recorded" | "Not Recorded";

interface Student {
  id: string;
  studentId: string;
  fullName: string;
  grade: string;
  section: string;
}

interface MarkRecord {
  studentId: string;
  examId: string;
  mark: string;
}

interface Examination {
  id: string;
  name: string;
  subject: string;
  grade: string;
  section: string;
  term: string;
  totalMarks: number;
}

const examinations: Examination[] = [
  {
    id: "EX-001",
    name: "Mathematics Midterm",
    subject: "Mathematics",
    grade: "Grade 9",
    section: "A",
    term: "Term 2",
    totalMarks: 50,
  },
  {
    id: "EX-002",
    name: "English Quiz 1",
    subject: "English",
    grade: "Grade 9",
    section: "A",
    term: "Term 2",
    totalMarks: 20,
  },
  {
    id: "EX-003",
    name: "Biology Final",
    subject: "Biology",
    grade: "Grade 10",
    section: "B",
    term: "Term 1",
    totalMarks: 100,
  },
];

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
];

const initialMarks: MarkRecord[] = [
  { studentId: "STU-2026-001", examId: "EX-001", mark: "42" },
  { studentId: "STU-2026-005", examId: "EX-001", mark: "38" },
  { studentId: "STU-2026-006", examId: "EX-001", mark: "45" },
  { studentId: "STU-2026-007", examId: "EX-001", mark: "35" },
];

export default function ExamMarksPage() {
  const [selectedExamId, setSelectedExamId] = useState("EX-001");
  const [marks, setMarks] = useState<MarkRecord[]>(initialMarks);
  const [search, setSearch] = useState("");
  const [savedMessage, setSavedMessage] = useState("");

  const selectedExam = examinations.find(
    (exam) => exam.id === selectedExamId
  );

  const classStudents = useMemo(() => {
    if (!selectedExam) return [];

    return students.filter(
      (student) =>
        student.grade === selectedExam.grade &&
        student.section === selectedExam.section
    );
  }, [selectedExam]);

  const filteredStudents = classStudents.filter((student) =>
    `${student.fullName} ${student.studentId}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const getMark = (studentId: string) => {
    return marks.find(
      (record) =>
        record.studentId === studentId &&
        record.examId === selectedExamId
    )?.mark ?? "";
  };

  const updateMark = (studentId: string, value: string) => {
    setSavedMessage("");

    if (
      value !== "" &&
      (!/^\d+(\.\d{0,2})?$/.test(value) ||
        Number(value) > (selectedExam?.totalMarks ?? 0))
    ) {
      return;
    }

    setMarks((prev) => {
      const existing = prev.find(
        (record) =>
          record.studentId === studentId &&
          record.examId === selectedExamId
      );

      if (existing) {
        return prev.map((record) =>
          record.studentId === studentId &&
          record.examId === selectedExamId
            ? { ...record, mark: value }
            : record
        );
      }

      return [
        ...prev,
        {
          studentId,
          examId: selectedExamId,
          mark: value,
        },
      ];
    });
  };

  const recordedCount = classStudents.filter(
    (student) => getMark(student.studentId) !== ""
  ).length;

  const recordedMarks = classStudents
    .map((student) => getMark(student.studentId))
    .filter((mark) => mark !== "")
    .map(Number);

  const average =
    recordedMarks.length > 0
      ? recordedMarks.reduce((sum, mark) => sum + mark, 0) /
        recordedMarks.length
      : 0;

  const saveMarks = () => {
    setSavedMessage("Marks saved successfully!");
    window.setTimeout(() => setSavedMessage(""), 3000);
  };

  if (!selectedExam) return null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Exam Marks
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Record and manage students' examination results.
          </p>
        </div>

        <button
          onClick={saveMarks}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Save size={18} />
          Save Marks
        </button>
      </div>

      {/* Examination Selection */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Select Examination
        </label>

        <select
          value={selectedExamId}
          onChange={(e) => setSelectedExamId(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-blue-500 md:max-w-xl"
        >
          {examinations.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.name} - {exam.grade} {exam.section}
            </option>
          ))}
        </select>

        <div className="mt-5 grid grid-cols-2 gap-4 border-t border-gray-100 pt-5 md:grid-cols-4">
          <ExamInfo label="Subject" value={selectedExam.subject} />
          <ExamInfo label="Class" value={`${selectedExam.grade} ${selectedExam.section}`} />
          <ExamInfo label="Term" value={selectedExam.term} />
          <ExamInfo label="Maximum Marks" value={`${selectedExam.totalMarks}`} />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Students"
          value={classStudents.length}
          icon={Users}
        />
        <StatCard
          title="Marks Recorded"
          value={`${recordedCount}/${classStudents.length}`}
          icon={ClipboardList}
        />
        <StatCard
          title="Class Average"
          value={`${average.toFixed(2)} / ${selectedExam.totalMarks}`}
          icon={Calculator}
        />
      </div>

      {/* Student Marks Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Student Results
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter each student's examination mark.
            </p>
          </div>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search student..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">No.</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Student Name</th>
                <th className="px-5 py-4">Mark</th>
                <th className="px-5 py-4">Percentage</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student, index) => {
                const mark = getMark(student.studentId);
                const percentage =
                  mark === ""
                    ? null
                    : (Number(mark) / selectedExam.totalMarks) * 100;

                const status: MarkStatus =
                  mark === "" ? "Not Recorded" : "Recorded";

                return (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 text-gray-500">
                      {index + 1}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {student.studentId}
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {student.fullName}
                    </td>
                    <td className="px-5 py-4">
                      <input
                        type="number"
                        min="0"
                        max={selectedExam.totalMarks}
                        step="0.01"
                        value={mark}
                        onChange={(e) =>
                          updateMark(student.studentId, e.target.value)
                        }
                        placeholder="Enter mark"
                        className="w-28 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                      />
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-700">
                      {percentage === null
                        ? "—"
                        : `${percentage.toFixed(1)}%`}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          status === "Recorded"
                            ? "bg-green-50 text-green-700"
                            : "bg-orange-50 text-orange-700"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-gray-500">
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-sm text-gray-500">
            {recordedCount} of {classStudents.length} students have recorded marks.
          </p>

          <button
            onClick={saveMarks}
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Save Marks
          </button>
        </div>
      </div>

      {savedMessage && (
        <p className="rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          {savedMessage}
        </p>
      )}
    </div>
  );
}

function ExamInfo({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string | number;
  icon: React.ElementType;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}
