


import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  UserRound,
  Users,
  UserCheck,
  UserX,
  X,
} from "lucide-react";

type TeacherStatus = "Active" | "Inactive";

interface Teacher {
  id: string;
  employeeId: string;
  fullName: string;
  email: string;
  phone: string;
  specialization: string;
  status: TeacherStatus;
}

const initialTeachers: Teacher[] = [
  {
    id: "1",
    employeeId: "TCH-2026-001",
    fullName: "Abebe Kebede",
    email: "abebe@example.com",
    phone: "0912345678",
    specialization: "Mathematics",
    status: "Active",
  },
  {
    id: "2",
    employeeId: "TCH-2026-002",
    fullName: "Meron Alemu",
    email: "meron@example.com",
    phone: "0911223344",
    specialization: "English",
    status: "Active",
  },
  {
    id: "3",
    employeeId: "TCH-2026-003",
    fullName: "Dawit Tesfaye",
    email: "dawit@example.com",
    phone: "0922334455",
    specialization: "Physics",
    status: "Inactive",
  },
];

const emptyForm = {
  employeeId: "",
  fullName: "",
  email: "",
  phone: "",
  specialization: "",
};

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState<Teacher | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesSearch =
        teacher.fullName.toLowerCase().includes(search.toLowerCase()) ||
        teacher.employeeId.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || teacher.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [teachers, search, statusFilter]);

  const activeCount = teachers.filter(
    (teacher) => teacher.status === "Active"
  ).length;

  const inactiveCount = teachers.filter(
    (teacher) => teacher.status === "Inactive"
  ).length;

  const openAddModal = () => {
    setEditingTeacher(null);
    setFormData(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (teacher: Teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      employeeId: teacher.employeeId,
      fullName: teacher.fullName,
      email: teacher.email,
      phone: teacher.phone,
      specialization: teacher.specialization,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTeacher(null);
    setFormData(emptyForm);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editingTeacher) {
      setTeachers((previous) =>
        previous.map((teacher) =>
          teacher.id === editingTeacher.id
            ? { ...teacher, ...formData }
            : teacher
        )
      );
    } else {
      const newTeacher: Teacher = {
        id: crypto.randomUUID(),
        ...formData,
        status: "Active",
      };

      setTeachers((previous) => [newTeacher, ...previous]);
    }

    closeModal();
  };

  const toggleStatus = (teacher: Teacher) => {
    const newStatus: TeacherStatus =
      teacher.status === "Active" ? "Inactive" : "Active";

    setTeachers((previous) =>
      previous.map((item) =>
        item.id === teacher.id
          ? { ...item, status: newStatus }
          : item
      )
    );
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Teacher Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your school's teachers and their information.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={18} />
          Add Teacher
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Teachers"
          value={teachers.length}
          icon={<Users size={22} />}
          color="blue"
        />

        <StatCard
          title="Active Teachers"
          value={activeCount}
          icon={<UserCheck size={22} />}
          color="green"
        />

        <StatCard
          title="Inactive Teachers"
          value={inactiveCount}
          icon={<UserX size={22} />}
          color="orange"
        />
      </div>

      {/* Search and filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by teacher name or employee ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Teachers table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            Teachers List
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredTeachers.length} teacher(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">Teacher</th>
                <th className="px-5 py-4 font-medium">Employee ID</th>
                <th className="px-5 py-4 font-medium">Phone</th>
                <th className="px-5 py-4 font-medium">Specialization</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {teacher.fullName.charAt(0).toUpperCase()}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-900">
                          {teacher.fullName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {teacher.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {teacher.employeeId}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {teacher.phone}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {teacher.specialization}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        teacher.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {teacher.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => openEditModal(teacher)}
                        title="Edit teacher"
                        className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => toggleStatus(teacher)}
                        title={
                          teacher.status === "Active"
                            ? "Deactivate teacher"
                            : "Activate teacher"
                        }
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                      >
                        <UserRound size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredTeachers.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-12 text-center text-gray-500"
                  >
                    No teachers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingTeacher ? "Edit Teacher" : "Add New Teacher"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the teacher's information below.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <FormField
                label="Employee ID"
                value={formData.employeeId}
                placeholder="TCH-2026-004"
                onChange={(value) =>
                  setFormData({ ...formData, employeeId: value })
                }
              />

              <FormField
                label="Full Name"
                value={formData.fullName}
                placeholder="Enter full name"
                onChange={(value) =>
                  setFormData({ ...formData, fullName: value })
                }
              />

              <FormField
                label="Email Address"
                value={formData.email}
                placeholder="teacher@example.com"
                type="email"
                onChange={(value) =>
                  setFormData({ ...formData, email: value })
                }
              />

              <FormField
                label="Phone Number"
                value={formData.phone}
                placeholder="09XXXXXXXX"
                onChange={(value) =>
                  setFormData({ ...formData, phone: value })
                }
              />

              <FormField
                label="Specialization"
                value={formData.specialization}
                placeholder="e.g. Mathematics"
                onChange={(value) =>
                  setFormData({ ...formData, specialization: value })
                }
              />

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  {editingTeacher ? "Save Changes" : "Add Teacher"}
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
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "green" | "orange";
}) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div className={`rounded-lg p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>

      <h3 className="mt-4 text-2xl font-bold text-gray-900">
        {value}
      </h3>
    </div>
  );
}

function FormField({
  label,
  value,
  placeholder,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        required
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}
