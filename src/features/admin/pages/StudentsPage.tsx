


import { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  MoreVertical,
  Pencil,
  Archive,
  GraduationCap,
  Users,
  UserCheck,
  UserX,
  X,
} from "lucide-react";

type StudentStatus = "Active" | "Graduated" | "Transferred" | "Archived";

interface Student {
  id: string;
  studentId: string;
  fullName: string;
  email: string;
  phone: string;
  grade: string;
  section: string;
  status: StudentStatus;
}

const initialStudents: Student[] = [
  {
    id: "1",
    studentId: "STU-2026-001",
    fullName: "Abebe Kebede",
    email: "abebe@example.com",
    phone: "0912345678",
    grade: "Grade 9",
    section: "A",
    status: "Active",
  },
  {
    id: "2",
    studentId: "STU-2026-002",
    fullName: "Meron Alemu",
    email: "meron@example.com",
    phone: "0911223344",
    grade: "Grade 10",
    section: "B",
    status: "Active",
  },
  {
    id: "3",
    studentId: "STU-2026-003",
    fullName: "Dawit Tesfaye",
    email: "dawit@example.com",
    phone: "0922334455",
    grade: "Grade 11",
    section: "A",
    status: "Transferred",
  },
  {
    id: "4",
    studentId: "STU-2026-004",
    fullName: "Hana Getachew",
    email: "hana@example.com",
    phone: "0933445566",
    grade: "Grade 12",
    section: "C",
    status: "Graduated",
  },
];

const emptyForm = {
  studentId: "",
  fullName: "",
  email: "",
  phone: "",
  grade: "Grade 9",
  section: "A",
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const graduatedCount = students.filter(
    (student) => student.status === "Graduated"
  ).length;

  const archivedCount = students.filter(
    (student) => student.status === "Archived"
  ).length;

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.fullName.toLowerCase().includes(search.toLowerCase()) ||
      student.studentId.toLowerCase().includes(search.toLowerCase());

    const matchesGrade =
      gradeFilter === "All" || student.grade === gradeFilter;

    const matchesStatus =
      statusFilter === "All" || student.status === statusFilter;

    return matchesSearch && matchesGrade && matchesStatus;
  });

  const openAddForm = () => {
    setEditingStudent(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (student: Student) => {
    setEditingStudent(student);

    setFormData({
      studentId: student.studentId,
      fullName: student.fullName,
      email: student.email,
      phone: student.phone,
      grade: student.grade,
      section: student.section,
    });

    setShowForm(true);
    setActiveMenu(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingStudent) {
      setStudents((current) =>
        current.map((student) =>
          student.id === editingStudent.id
            ? { ...student, ...formData }
            : student
        )
      );
    } else {
      const newStudent: Student = {
        id: crypto.randomUUID(),
        ...formData,
        status: "Active",
      };

      setStudents((current) => [newStudent, ...current]);
    }

    setShowForm(false);
    setEditingStudent(null);
    setFormData(emptyForm);
  };

  const archiveStudent = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to archive this student?"
    );

    if (!confirmed) return;

    setStudents((current) =>
      current.map((student) =>
        student.id === id
          ? { ...student, status: "Archived" }
          : student
      )
    );

    setActiveMenu(null);
  };

  const getStatusStyle = (status: StudentStatus) => {
    const styles: Record<StudentStatus, string> = {
      Active: "bg-green-100 text-green-700",
      Graduated: "bg-blue-100 text-blue-700",
      Transferred: "bg-orange-100 text-orange-700",
      Archived: "bg-gray-100 text-gray-600",
    };

    return styles[status];
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Student Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage student registration and academic information.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={18} />
          Add Student
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Students",
            value: students.length,
            icon: GraduationCap,
            color: "bg-blue-100 text-blue-700",
          },
          {
            title: "Active Students",
            value: activeCount,
            icon: UserCheck,
            color: "bg-green-100 text-green-700",
          },
          {
            title: "Graduated",
            value: graduatedCount,
            icon: Users,
            color: "bg-purple-100 text-purple-700",
          },
          {
            title: "Archived",
            value: archivedCount,
            icon: UserX,
            color: "bg-orange-100 text-orange-700",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h2 className="mt-2 text-2xl font-bold text-gray-900">
                    {item.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${item.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Student table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="flex flex-col gap-4 border-b border-gray-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              All Students
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              View and manage registered students.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 sm:w-60"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter size={17} className="text-gray-400" />

              <select
                value={gradeFilter}
                onChange={(e) => setGradeFilter(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Grades</option>
                <option value="Grade 9">Grade 9</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
                <option value="Grade 12">Grade 12</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Graduated">Graduated</option>
                <option value="Transferred">Transferred</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Grade / Section</th>
                <th className="px-5 py-4">Phone</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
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

                      <div>
                        <p className="font-medium text-gray-900">
                          {student.fullName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-700">
                    {student.studentId}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {student.grade} / {student.section}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {student.phone}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(student.status)}`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="relative px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        setActiveMenu(
                          activeMenu === student.id ? null : student.id
                        )
                      }
                      className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      aria-label={`Actions for ${student.fullName}`}
                    >
                      <MoreVertical size={19} />
                    </button>

                    {activeMenu === student.id && (
                      <div className="absolute right-8 top-12 z-10 w-40 rounded-lg border border-gray-200 bg-white py-2 text-left shadow-lg">
                        <button
                          onClick={() => openEditForm(student)}
                          className="flex w-full items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-50"
                        >
                          <Pencil size={16} />
                          Edit
                        </button>

                        {student.status !== "Archived" && (
                          <button
                            onClick={() => archiveStudent(student.id)}
                            className="flex w-full items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50"
                          >
                            <Archive size={16} />
                            Archive
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No students found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Add / Edit Student Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingStudent ? "Edit Student" : "Register New Student"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the student's information below.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Student ID
                  </label>
                  <input
                    required
                    value={formData.studentId}
                    onChange={(e) =>
                      setFormData({ ...formData, studentId: e.target.value })
                    }
                    placeholder="STU-2026-005"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Enter full name"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="student@example.com"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>
                  <input
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="0912345678"
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Grade
                  </label>
                  <select
                    value={formData.grade}
                    onChange={(e) =>
                      setFormData({ ...formData, grade: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Section
                  </label>
                  <select
                    value={formData.section}
                    onChange={(e) =>
                      setFormData({ ...formData, section: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  >
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                    <option>D</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  {editingStudent ? "Save Changes" : "Register Student"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
