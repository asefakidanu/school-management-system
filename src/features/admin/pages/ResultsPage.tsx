


import { useMemo, useState } from "react";
import {
  Search,
  Users,
  Award,
  Calculator,
//   ClipboardCheck,
  AlertCircle,
} from "lucide-react";

interface Exam {
  id: string;
  name: string;
  subject: string;
  grade: string;
  section: string;
  academicYear: string;
  term: string;
  totalMarks: number;
}

interface Student {
  id: string;
  studentId: string;
  fullName: string;
  grade: string;
  section: string;
}

interface Mark {
  examId: string;
  studentId: string;
  mark: number;
}

const exams: Exam[] = [
  {
    id: "EX-001",
    name: "Mathematics Midterm",
    subject: "Mathematics",
    grade: "Grade 9",
    section: "A",
    academicYear: "2018 E.C.",
    term: "Term 2",
    totalMarks: 50,
  },
  {
    id: "EX-002",
    name: "English Quiz 1",
    subject: "English",
    grade: "Grade 9",
    section: "A",
    academicYear: "2018 E.C.",
    term: "Term 2",
    totalMarks: 20,
  },
  {
    id: "EX-003",
    name: "Biology Midterm",
    subject: "Biology",
    grade: "Grade 9",
    section: "A",
    academicYear: "2018 E.C.",
    term: "Term 2",
    totalMarks: 50,
  },
  {
    id: "EX-004",
    name: "Chemistry Midterm",
    subject: "Chemistry",
    grade: "Grade 9",
    section: "A",
    academicYear: "2018 E.C.",
    term: "Term 2",
    totalMarks: 50,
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
];

const marks: Mark[] = [
  { examId: "EX-001", studentId: "STU-2026-001", mark: 42 },
  { examId: "EX-001", studentId: "STU-2026-005", mark: 38 },
  { examId: "EX-001", studentId: "STU-2026-006", mark: 45 },
  { examId: "EX-001", studentId: "STU-2026-007", mark: 35 },

  { examId: "EX-002", studentId: "STU-2026-001", mark: 16 },
  { examId: "EX-002", studentId: "STU-2026-005", mark: 15 },
  { examId: "EX-002", studentId: "STU-2026-006", mark: 18 },
  { examId: "EX-002", studentId: "STU-2026-007", mark: 14 },

  { examId: "EX-003", studentId: "STU-2026-001", mark: 45 },
  { examId: "EX-003", studentId: "STU-2026-005", mark: 40 },
  { examId: "EX-003", studentId: "STU-2026-006", mark: 42 },
  { examId: "EX-003", studentId: "STU-2026-007", mark: 38 },

  { examId: "EX-004", studentId: "STU-2026-001", mark: 40 },
  { examId: "EX-004", studentId: "STU-2026-005", mark: 35 },
  { examId: "EX-004", studentId: "STU-2026-006", mark: 43 },
  { examId: "EX-004", studentId: "STU-2026-007", mark: 37 },
];

interface StudentResult {
  student: Student;
  totalObtained: number;
  totalPossible: number;
  percentage: number;
  completedSubjects: number;
  missingSubjects: number;
}

export default function ResultsPage() {
  const [academicYear, setAcademicYear] = useState("2018 E.C.");
  const [term, setTerm] = useState("Term 2");
  const [grade, setGrade] = useState("Grade 9");
  const [section, setSection] = useState("A");
  const [search, setSearch] = useState("");

  const classExams = exams.filter(
    (exam) =>
      exam.academicYear === academicYear &&
      exam.term === term &&
      exam.grade === grade &&
      exam.section === section
  );

  const classStudents = students.filter(
    (student) =>
      student.grade === grade && student.section === section
  );

  const results: StudentResult[] = useMemo(() => {
    return classStudents.map((student) => {
      let totalObtained = 0;
      let totalPossible = 0;
      let completedSubjects = 0;

      classExams.forEach((exam) => {
        const studentMark = marks.find(
          (mark) =>
            mark.examId === exam.id &&
            mark.studentId === student.studentId
        );

        if (studentMark) {
          totalObtained += studentMark.mark;
          totalPossible += exam.totalMarks;
          completedSubjects++;
        }
      });

      const missingSubjects = classExams.length - completedSubjects;

      const percentage =
        totalPossible > 0
          ? (totalObtained / totalPossible) * 100
          : 0;

      return {
        student,
        totalObtained,
        totalPossible,
        percentage,
        completedSubjects,
        missingSubjects,
      };
    });
  }, [classStudents, classExams]);

  const filteredResults = results.filter((result) =>
    `${result.student.fullName} ${result.student.studentId}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const completedResults = results.filter(
    (result) => result.missingSubjects === 0 && classExams.length > 0
  );

  const classAverage =
    completedResults.length > 0
      ? completedResults.reduce(
          (sum, result) => sum + result.percentage,
          0
        ) / completedResults.length
      : 0;

  const highestScore =
    completedResults.length > 0
      ? Math.max(...completedResults.map((result) => result.percentage))
      : 0;

  const studentsWithMissingMarks = results.filter(
    (result) => result.missingSubjects > 0
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Results Management
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          View and calculate students' academic performance.
        </p>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="mb-4 font-semibold text-slate-800">
          Select Academic Class
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <FilterField label="Academic Year" value={academicYear} onChange={setAcademicYear}>
            <option>2018 E.C.</option>
            <option>2017 E.C.</option>
          </FilterField>

          <FilterField label="Term" value={term} onChange={setTerm}>
            <option>Term 1</option>
            <option>Term 2</option>
            <option>Term 3</option>
          </FilterField>

          <FilterField label="Grade" value={grade} onChange={setGrade}>
            <option>Grade 9</option>
            <option>Grade 10</option>
            <option>Grade 11</option>
            <option>Grade 12</option>
          </FilterField>

          <FilterField label="Section" value={section} onChange={setSection}>
            <option>A</option>
            <option>B</option>
            <option>C</option>
            <option>D</option>
          </FilterField>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Students"
          value={results.length}
          icon={Users}
        />
        <StatCard
          title="Class Average"
          value={`${classAverage.toFixed(1)}%`}
          icon={Calculator}
        />
        <StatCard
          title="Highest Score"
          value={`${highestScore.toFixed(1)}%`}
          icon={Award}
        />
        <StatCard
          title="Missing Results"
          value={studentsWithMissingMarks}
          icon={AlertCircle}
        />
      </div>

      {/* Results Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-800">
              Student Academic Results
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {classExams.length} examinations included in this calculation.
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
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Total Obtained</th>
                <th className="px-5 py-4">Total Possible</th>
                <th className="px-5 py-4">Average</th>
                <th className="px-5 py-4">Subjects</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredResults.map((result) => (
                <tr key={result.student.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {result.student.fullName}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {result.student.studentId}
                  </td>

                  <td className="px-5 py-4 font-medium">
                    {result.totalObtained}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {result.totalPossible}
                  </td>

                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {result.missingSubjects > 0
                      ? "Incomplete"
                      : `${result.percentage.toFixed(1)}%`}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {result.completedSubjects}/{classExams.length}
                  </td>

                  <td className="px-5 py-4">
                    {result.missingSubjects > 0 ? (
                      <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                        Incomplete
                      </span>
                    ) : (
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                        Complete
                      </span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredResults.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-gray-500">
                    No student results found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-200 bg-gray-50 px-5 py-4">
          <p className="text-xs text-gray-500">
            Students with missing examination marks are excluded from the class average.
            Incomplete results are not treated as zero.
          </p>
        </div>
      </div>
    </div>
  );
}

function FilterField({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
      >
        {children}
      </select>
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
