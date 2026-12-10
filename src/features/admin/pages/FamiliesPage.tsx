


import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Pencil,
  UserCheck,
  UserX,
  Users,
  X,
  UsersRound,
} from "lucide-react";

type FamilyStatus = "Active" | "Inactive";

interface Family {
  id: string;
  familyId: string;
  fullName: string;
  email: string;
  phone: string;
  relationship: string;
  address: string;
  children: string[];
  status: FamilyStatus;
}

const availableStudents = [
  { id: "STU-2026-001", name: "Abebe Kebede", grade: "Grade 9" },
  { id: "STU-2026-002", name: "Meron Alemu", grade: "Grade 10" },
  { id: "STU-2026-003", name: "Dawit Tesfaye", grade: "Grade 11" },
  { id: "STU-2026-004", name: "Hana Getachew", grade: "Grade 12" },
];

const initialFamilies: Family[] = [
  {
    id: "1",
    familyId: "FAM-2026-001",
    fullName: "Kebede Abebe",
    email: "kebede@gmail.com",
    phone: "0912345678",
    relationship: "Father",
    address: "Finote Selam, Amhara",
    children: ["STU-2026-001", "STU-2026-002"],
    status: "Active",
  },
  {
    id: "2",
    familyId: "FAM-2026-002",
    fullName: "Alemu Getachew",
    email: "alemu@gmail.com",
    phone: "0923456789",
    relationship: "Mother",
    address: "Bahir Dar, Amhara",
    children: ["STU-2026-003"],
    status: "Active",
  },
  {
    id: "3",
    familyId: "FAM-2026-003",
    fullName: "Tesfaye Dawit",
    email: "tesfaye@gmail.com",
    phone: "0934567890",
    relationship: "Guardian",
    address: "Injibara, Amhara",
    children: ["STU-2026-004"],
    status: "Inactive",
  },
];

const emptyForm = {
  familyId: "",
  fullName: "",
  email: "",
  phone: "",
  relationship: "Father",
  address: "",
  children: [] as string[],
};

type FamilyFormData = typeof emptyForm;

export default function FamiliesPage() {
  const [families, setFamilies] = useState<Family[]>(initialFamilies);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFamily, setEditingFamily] = useState<Family | null>(null);
  const [formData, setFormData] = useState<FamilyFormData>(emptyForm);

  const filteredFamilies = useMemo(() => {
    return families.filter((family) => {
      const matchesSearch =
        family.fullName.toLowerCase().includes(search.toLowerCase()) ||
        family.familyId.toLowerCase().includes(search.toLowerCase()) ||
        family.email.toLowerCase().includes(search.toLowerCase()) ||
        family.phone.includes(search);

      const matchesStatus =
        statusFilter === "All" || family.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [families, search, statusFilter]);

  const activeCount = families.filter(
    (family) => family.status === "Active"
  ).length;

  const inactiveCount = families.filter(
    (family) => family.status === "Inactive"
  ).length;

  const totalLinkedStudents = families.reduce(
    (total, family) => total + family.children.length,
    0
  );

  const openAddModal = () => {
    setEditingFamily(null);
    setFormData({
      ...emptyForm,
      familyId: `FAM-2026-${String(families.length + 1).padStart(3, "0")}`,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (family: Family) => {
    setEditingFamily(family);
    setFormData({
      familyId: family.familyId,
      fullName: family.fullName,
      email: family.email,
      phone: family.phone,
      relationship: family.relationship,
      address: family.address,
      children: [...family.children],
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingFamily(null);
    setFormData(emptyForm);
  };

  const toggleStudent = (studentId: string) => {
    setFormData((current) => ({
      ...current,
      children: current.children.includes(studentId)
        ? current.children.filter((id) => id !== studentId)
        : [...current.children, studentId],
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (formData.children.length === 0) {
      alert("Please link at least one student to this family.");
      return;
    }

    if (editingFamily) {
      setFamilies((current) =>
        current.map((family) =>
          family.id === editingFamily.id
            ? { ...family, ...formData }
            : family
        )
      );
    } else {
      const newFamily: Family = {
        id: crypto.randomUUID(),
        ...formData,
        status: "Active",
      };

      setFamilies((current) => [...current, newFamily]);
    }

    closeModal();
  };

  const toggleStatus = (family: Family) => {
    const nextStatus: FamilyStatus =
      family.status === "Active" ? "Inactive" : "Active";

    const confirmed = window.confirm(
      `Are you sure you want to ${nextStatus === "Active" ? "activate" : "deactivate"} ${family.fullName}'s account?`
    );

    if (!confirmed) return;

    setFamilies((current) =>
      current.map((item) =>
        item.id === family.id
          ? { ...item, status: nextStatus }
          : item
      )
    );
  };

  const getStudentName = (studentId: string) => {
    const student = availableStudents.find(
      (item) => item.id === studentId
    );

    return student?.name ?? "Unknown student";
  };

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Family Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage parents, guardians, and their linked students.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800"
        >
          <Plus size={18} />
          Add Family
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Families"
          value={families.length}
          icon={<Users size={22} />}
          iconColor="bg-blue-100 text-blue-700"
        />

        <StatCard
          title="Active Families"
          value={activeCount}
          icon={<UserCheck size={22} />}
          iconColor="bg-green-100 text-green-700"
        />

        <StatCard
          title="Inactive Families"
          value={inactiveCount}
          icon={<UserX size={22} />}
          iconColor="bg-orange-100 text-orange-700"
        />

        <StatCard
          title="Linked Students"
          value={totalLinkedStudents}
          icon={<UsersRound size={22} />}
          iconColor="bg-purple-100 text-purple-700"
        />
      </div>

      {/* Search and filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, family ID, email or phone..."
            className="w-full rounded-lg border border-gray-300 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Family table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">All Families</h2>
          <p className="mt-1 text-sm text-gray-500">
            {filteredFamilies.length} family account(s) found
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-225 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4">Family / Guardian</th>
                <th className="px-5 py-4">Family ID</th>
                <th className="px-5 py-4">Relationship</th>
                <th className="px-5 py-4">Linked Students</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredFamilies.map((family) => (
                <tr key={family.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-semibold text-purple-700">
                        {family.fullName.charAt(0)}
                      </div>

                      <div>
                        <p className="font-semibold text-gray-900">
                          {family.fullName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {family.email}
                        </p>
                        <p className="text-xs text-gray-500">
                          {family.phone}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 font-medium text-gray-700">
                    {family.familyId}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {family.relationship}
                  </td>

                  <td className="px-5 py-4">
                    <div className="space-y-1">
                      {family.children.map((studentId) => (
                        <p
                          key={studentId}
                          className="text-xs text-gray-600"
                        >
                          {getStudentName(studentId)}
                        </p>
                      ))}
                      <span className="inline-block rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                        {family.children.length} student(s)
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        family.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {family.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => openEditModal(family)}
                        title="Edit family"
                        className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => toggleStatus(family)}
                        title={
                          family.status === "Active"
                            ? "Deactivate family"
                            : "Activate family"
                        }
                        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                      >
                        {family.status === "Active" ? (
                          <UserX size={17} />
                        ) : (
                          <UserCheck size={17} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredFamilies.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <UsersRound
                      size={36}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-3 font-medium text-gray-700">
                      No families found
                    </p>
                    <p className="mt-1 text-sm text-gray-500">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingFamily ? "Edit Family" : "Register New Family"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter guardian details and link their students.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Family ID">
                  <input
                    required
                    value={formData.familyId}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        familyId: event.target.value,
                      })
                    }
                    className="form-input"
                  />
                </FormField>

                <FormField label="Full Name">
                  <input
                    required
                    value={formData.fullName}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        fullName: event.target.value,
                      })
                    }
                    className="form-input"
                    placeholder="Enter parent or guardian name"
                  />
                </FormField>

                <FormField label="Email Address">
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        email: event.target.value,
                      })
                    }
                    className="form-input"
                    placeholder="example@gmail.com"
                  />
                </FormField>

                <FormField label="Phone Number">
                  <input
                    required
                    value={formData.phone}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        phone: event.target.value,
                      })
                    }
                    className="form-input"
                    placeholder="09XXXXXXXX"
                  />
                </FormField>

                <FormField label="Relationship">
                  <select
                    value={formData.relationship}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        relationship: event.target.value,
                      })
                    }
                    className="form-input"
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                    <option value="Other">Other</option>
                  </select>
                </FormField>

                <FormField label="Address">
                  <input
                    required
                    value={formData.address}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        address: event.target.value,
                      })
                    }
                    className="form-input"
                    placeholder="Town, Region"
                  />
                </FormField>
              </div>

              {/* Link students */}
              <div>
                <div className="mb-3">
                  <h3 className="font-semibold text-gray-900">
                    Link Students
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Select all students belonging to this family.
                  </p>
                </div>

                <div className="max-h-52 space-y-2 overflow-y-auto rounded-lg border border-gray-200 p-3">
                  {availableStudents.map((student) => {
                    const isSelected = formData.children.includes(student.id);

                    return (
                      <label
                        key={student.id}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border p-3 transition ${
                          isSelected
                            ? "border-blue-300 bg-blue-50"
                            : "border-gray-100 hover:bg-gray-50"
                        }`}
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {student.name}
                          </p>
                          <p className="text-xs text-gray-500">
                            {student.id} · {student.grade}
                          </p>
                        </div>

                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleStudent(student.id)}
                          className="h-4 w-4 accent-blue-700"
                        />
                      </label>
                    );
                  })}
                </div>

                <p className="mt-2 text-xs text-gray-500">
                  {formData.children.length} student(s) selected
                </p>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  {editingFamily ? "Save Changes" : "Register Family"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  iconColor: string;
}

function StatCard({ title, value, icon, iconColor }: StatCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <div className={`rounded-lg p-3 ${iconColor}`}>{icon}</div>
      </div>
      <p className="mt-3 text-3xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

interface FormFieldProps {
  label: string;
  children: React.ReactNode;
}

function FormField({ label, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}
