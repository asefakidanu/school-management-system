


import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  ClipboardList,
  CalendarDays,
  BookOpen,
  Award,
} from "lucide-react";

type ExamType = "Quiz" | "Test" | "Midterm" | "Final";

interface Examination {
  id: string;
  name: string;
  type: ExamType;
  academicYear: string;
  term: string;
  grade: string;
  section: string;
  subject: string;
  examDate: string;
  totalMarks: number;
}

const initialExaminations: Examination[] = [
  {
    id: "EX-001",
    name: "Mathematics Midterm",
    type: "Midterm",
    academicYear: "2018 E.C.",
    term: "Term 2",
    grade: "Grade 9",
    section: "A",
    subject: "Mathematics",
    examDate: "2026-12-15",
    totalMarks: 50,
  },
  {
    id: "EX-002",
    name: "English Quiz 1",
    type: "Quiz",
    academicYear: "2018 E.C.",
    term: "Term 2",
    grade: "Grade 9",
    section: "A",
    subject: "English",
    examDate: "2026-12-17",
    totalMarks: 20,
  },
  {
    id: "EX-003",
    name: "Biology Final",
    type: "Final",
    academicYear: "2018 E.C.",
    term: "Term 1",
    grade: "Grade 10",
    section: "B",
    subject: "Biology",
    examDate: "2026-11-20",
    totalMarks: 100,
  },
];

const emptyForm = {
  name: "",
  type: "Quiz" as ExamType,
  academicYear: "2018 E.C.",
  term: "Term 2",
  grade: "Grade 9",
  section: "A",
  subject: "Mathematics",
  examDate: "",
  totalMarks: "20",
};

export default function ExaminationsPage() {
  const [examinations, setExaminations] = useState<Examination[]>(
    initialExaminations
  );

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [gradeFilter, setGradeFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingExam, setEditingExam] = useState<Examination | null>(null);
  const [form, setForm] = useState(emptyForm);

  const filteredExaminations = useMemo(() => {
    return examinations.filter((exam) => {
      const matchesSearch =
        exam.name.toLowerCase().includes(search.toLowerCase()) ||
        exam.subject.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" || exam.type === typeFilter;

      const matchesGrade =
        gradeFilter === "All" || exam.grade === gradeFilter;

      return matchesSearch && matchesType && matchesGrade;
    });
  }, [examinations, search, typeFilter, gradeFilter]);

  const openAddModal = () => {
    setEditingExam(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (exam: Examination) => {
    setEditingExam(exam);

    setForm({
      name: exam.name,
      type: exam.type,
      academicYear: exam.academicYear,
      term: exam.term,
      grade: exam.grade,
      section: exam.section,
      subject: exam.subject,
      examDate: exam.examDate,
      totalMarks: String(exam.totalMarks),
    });

    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.examDate || Number(form.totalMarks) <= 0) {
      alert("Please complete all required fields.");
      return;
    }

    const examData: Examination = {
      id: editingExam?.id || `EX-${crypto.randomUUID().slice(0, 8)}`,
      ...form,
      totalMarks: Number(form.totalMarks),
    };

    if (editingExam) {
      setExaminations((prev) =>
        prev.map((exam) =>
          exam.id === editingExam.id ? examData : exam
        )
      );
    } else {
      setExaminations((prev) => [examData, ...prev]);
    }

    setShowModal(false);
    setEditingExam(null);
    setForm(emptyForm);
  };

  const deleteExam = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this examination?"
    );

    if (confirmed) {
      setExaminations((prev) =>
        prev.filter((exam) => exam.id !== id)
      );
    }
  };

  const totalExams = examinations.length;
  const quizCount = examinations.filter((e) => e.type === "Quiz").length;
  const midtermCount = examinations.filter(
    (e) => e.type === "Midterm"
  ).length;
  const finalCount = examinations.filter((e) => e.type === "Final").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            Examination Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage school examinations.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Examination
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Examinations"
          value={totalExams}
          icon={ClipboardList}
          color="blue"
        />
        <StatCard
          title="Quizzes"
          value={quizCount}
          icon={BookOpen}
          color="purple"
        />
        <StatCard
          title="Midterms"
          value={midtermCount}
          icon={CalendarDays}
          color="orange"
        />
        <StatCard
          title="Final Exams"
          value={finalCount}
          icon={Award}
          color="green"
        />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search examination or subject..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Examination Types</option>
            <option value="Quiz">Quiz</option>
            <option value="Test">Test</option>
            <option value="Midterm">Midterm</option>
            <option value="Final">Final</option>
          </select>

          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Grades</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>
        </div>
      </div>

      {/* Examination Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-slate-800">
            Examination Records
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredExaminations.length} examinations found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Examination</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Class</th>
                <th className="px-5 py-4">Subject</th>
                <th className="px-5 py-4">Term</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Total Marks</th>
                <th className="px-5 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredExaminations.map((exam) => (
                <tr key={exam.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">
                      {exam.name}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {exam.id} · {exam.academicYear}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                      {exam.type}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {exam.grade} - {exam.section}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {exam.subject}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {exam.term}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {exam.examDate}
                  </td>

                  <td className="px-5 py-4 font-semibold text-slate-700">
                    {exam.totalMarks}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => openEditModal(exam)}
                        title="Edit examination"
                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteExam(exam.id)}
                        title="Delete examination"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredExaminations.length === 0 && (
                <tr>
                  <td
                    colSpan={8}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No examinations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
              <div>
                <h2 className="text-xl font-bold text-slate-800">
                  {editingExam ? "Edit Examination" : "Create Examination"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the examination details below.
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Examination Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Mathematics Midterm"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Examination Type">
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value as ExamType })
                    }
                    className="exam-input"
                  >
                    <option>Quiz</option>
                    <option>Test</option>
                    <option>Midterm</option>
                    <option>Final</option>
                  </select>
                </FormField>

                <FormField label="Academic Year">
                  <select
                    value={form.academicYear}
                    onChange={(e) =>
                      setForm({ ...form, academicYear: e.target.value })
                    }
                    className="exam-input"
                  >
                    <option>2018 E.C.</option>
                    <option>2017 E.C.</option>
                  </select>
                </FormField>

                <FormField label="Term">
                  <select
                    value={form.term}
                    onChange={(e) =>
                      setForm({ ...form, term: e.target.value })
                    }
                    className="exam-input"
                  >
                    <option>Term 1</option>
                    <option>Term 2</option>
                    <option>Term 3</option>
                  </select>
                </FormField>

                <FormField label="Grade">
                  <select
                    value={form.grade}
                    onChange={(e) =>
                      setForm({ ...form, grade: e.target.value })
                    }
                    className="exam-input"
                  >
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>
                </FormField>

                <FormField label="Section">
                  <select
                    value={form.section}
                    onChange={(e) =>
                      setForm({ ...form, section: e.target.value })
                    }
                    className="exam-input"
                  >
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                    <option>D</option>
                  </select>
                </FormField>

                <FormField label="Subject">
                  <select
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    className="exam-input"
                  >
                    <option>Mathematics</option>
                    <option>English</option>
                    <option>Biology</option>
                    <option>Chemistry</option>
                    <option>Physics</option>
                    <option>Geography</option>
                    <option>History</option>
                    <option>ICT</option>
                  </select>
                </FormField>

                <FormField label="Examination Date">
                  <input
                    required
                    type="date"
                    value={form.examDate}
                    onChange={(e) =>
                      setForm({ ...form, examDate: e.target.value })
                    }
                    className="exam-input"
                  />
                </FormField>

                <FormField label="Total Marks">
                  <input
                    required
                    type="number"
                    min="1"
                    value={form.totalMarks}
                    onChange={(e) =>
                      setForm({ ...form, totalMarks: e.target.value })
                    }
                    className="exam-input"
                  />
                </FormField>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  {editingExam ? "Save Changes" : "Create Examination"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
  color: "blue" | "purple" | "orange" | "green";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    purple: "bg-purple-50 text-purple-600",
    orange: "bg-orange-50 text-orange-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`rounded-lg p-2.5 ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-3 text-2xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}
