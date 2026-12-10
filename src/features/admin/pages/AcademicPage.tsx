

import { useMemo, useState } from "react";
import {
  CalendarDays,
  GraduationCap,
  Layers,
  BookOpen,
  Plus,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

type TabKey = "years" | "terms" | "grades" | "sections" | "subjects";

interface AcademicRecord {
  id: string;
  name: string;
  code?: string;
  startDate?: string;
  endDate?: string;
  academicYearId?: string;
  gradeId?: string;
  capacity?: string;
  status?: string;
}

const initialData: Record<TabKey, AcademicRecord[]> = {
  years: [
    {
      id: "1",
      name: "2018 E.C.",
      startDate: "2025-09-11",
      endDate: "2026-06-30",
      status: "Active",
    },
    {
      id: "2",
      name: "2017 E.C.",
      startDate: "2024-09-11",
      endDate: "2025-06-30",
      status: "Completed",
    },
  ],
  terms: [
    {
      id: "1",
      name: "Term 1",
      academicYearId: "1",
      startDate: "2025-09-11",
      endDate: "2025-12-30",
      status: "Completed",
    },
    {
      id: "2",
      name: "Term 2",
      academicYearId: "1",
      startDate: "2026-01-05",
      endDate: "2026-03-30",
      status: "Active",
    },
    {
      id: "3",
      name: "Term 3",
      academicYearId: "1",
      startDate: "2026-04-01",
      endDate: "2026-06-30",
      status: "Upcoming",
    },
  ],
  grades: [
    { id: "1", name: "Grade 9" },
    { id: "2", name: "Grade 10" },
    { id: "3", name: "Grade 11" },
    { id: "4", name: "Grade 12" },
  ],
  sections: [
    { id: "1", name: "A", gradeId: "1", capacity: "45" },
    { id: "2", name: "B", gradeId: "1", capacity: "45" },
    { id: "3", name: "A", gradeId: "2", capacity: "40" },
    { id: "4", name: "A", gradeId: "3", capacity: "40" },
    { id: "5", name: "A", gradeId: "4", capacity: "35" },
  ],
  subjects: [
    { id: "1", name: "Mathematics", code: "MATH" },
    { id: "2", name: "English", code: "ENG" },
    { id: "3", name: "Biology", code: "BIO" },
    { id: "4", name: "Chemistry", code: "CHEM" },
    { id: "5", name: "Physics", code: "PHY" },
    { id: "6", name: "Geography", code: "GEO" },
    { id: "7", name: "History", code: "HIST" },
    { id: "8", name: "ICT", code: "ICT" },
  ],
};

const tabConfig: {
  key: TabKey;
  label: string;
  icon: typeof CalendarDays;
}[] = [
  { key: "years", label: "Academic Years", icon: CalendarDays },
  { key: "terms", label: "Terms", icon: Layers },
  { key: "grades", label: "Grades", icon: GraduationCap },
  { key: "sections", label: "Sections", icon: Layers },
  { key: "subjects", label: "Subjects", icon: BookOpen },
];

export default function AcademicPage() {
  const [data, setData] = useState(initialData);
  const [activeTab, setActiveTab] = useState<TabKey>("years");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] =
    useState<AcademicRecord | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});

  const records = data[activeTab];

  const academicYearOptions = useMemo(
    () => data.years.map((item) => ({ value: item.id, label: item.name })),
    [data.years]
  );

  const gradeOptions = useMemo(
    () => data.grades.map((item) => ({ value: item.id, label: item.name })),
    [data.grades]
  );

  const fields: Record<
    TabKey,
    { name: string; label: string; type?: string; options?: { value: string; label: string }[] }[]
  > = {
    years: [
      { name: "name", label: "Academic Year", type: "text" },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Active", label: "Active" },
          { value: "Upcoming", label: "Upcoming" },
          { value: "Completed", label: "Completed" },
        ],
      },
    ],
    terms: [
      { name: "name", label: "Term Name", type: "text" },
      {
        name: "academicYearId",
        label: "Academic Year",
        type: "select",
        options: academicYearOptions,
      },
      { name: "startDate", label: "Start Date", type: "date" },
      { name: "endDate", label: "End Date", type: "date" },
      {
        name: "status",
        label: "Status",
        type: "select",
        options: [
          { value: "Active", label: "Active" },
          { value: "Upcoming", label: "Upcoming" },
          { value: "Completed", label: "Completed" },
        ],
      },
    ],
    grades: [
      { name: "name", label: "Grade Name", type: "text" },
    ],
    sections: [
      { name: "name", label: "Section Name", type: "text" },
      {
        name: "gradeId",
        label: "Grade",
        type: "select",
        options: gradeOptions,
      },
      { name: "capacity", label: "Student Capacity", type: "number" },
    ],
    subjects: [
      { name: "name", label: "Subject Name", type: "text" },
      { name: "code", label: "Subject Code", type: "text" },
    ],
  };

  const openAddModal = () => {
    setEditingRecord(null);
    setFormData({});
    setIsModalOpen(true);
  };

  const openEditModal = (record: AcademicRecord) => {
    setEditingRecord(record);
    setFormData({
      name: record.name,
      code: record.code ?? "",
      startDate: record.startDate ?? "",
      endDate: record.endDate ?? "",
      academicYearId: record.academicYearId ?? "",
      gradeId: record.gradeId ?? "",
      capacity: record.capacity ?? "",
      status: record.status ?? "",
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingRecord(null);
    setFormData({});
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newRecord: AcademicRecord = {
      id: editingRecord?.id ?? crypto.randomUUID(),
      name: formData.name.trim(),
      code: formData.code,
      startDate: formData.startDate,
      endDate: formData.endDate,
      academicYearId: formData.academicYearId,
      gradeId: formData.gradeId,
      capacity: formData.capacity,
      status: formData.status,
    };

    setData((current) => ({
      ...current,
      [activeTab]: editingRecord
        ? current[activeTab].map((record) =>
            record.id === editingRecord.id ? newRecord : record
          )
        : [...current[activeTab], newRecord],
    }));

    closeModal();
  };

  const deleteRecord = (record: AcademicRecord) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${record.name}"?`
    );

    if (!confirmed) return;

    setData((current) => ({
      ...current,
      [activeTab]: current[activeTab].filter(
        (item) => item.id !== record.id
      ),
    }));
  };

  const getAcademicYearName = (id?: string) =>
    data.years.find((item) => item.id === id)?.name ?? "Not assigned";

  const getGradeName = (id?: string) =>
    data.grades.find((item) => item.id === id)?.name ?? "Not assigned";

  const getRecordDetails = (record: AcademicRecord) => {
    switch (activeTab) {
      case "years":
        return (
          <>
            <p>{record.startDate} – {record.endDate}</p>
            <StatusLabel status={record.status ?? "Active"} />
          </>
        );

      case "terms":
        return (
          <>
            <p>{getAcademicYearName(record.academicYearId)}</p>
            <p className="text-xs text-gray-500">
              {record.startDate} – {record.endDate}
            </p>
            <StatusLabel status={record.status ?? "Active"} />
          </>
        );

      case "grades":
        return <p>Secondary school grade</p>;

      case "sections":
        return (
          <>
            <p>{getGradeName(record.gradeId)}</p>
            <p className="text-xs text-gray-500">
              Capacity: {record.capacity || "Not set"} students
            </p>
          </>
        );

      case "subjects":
        return <p>Subject Code: {record.code || "Not set"}</p>;
    }
  };

  const titleMap: Record<TabKey, string> = {
    years: "Academic Years",
    terms: "Terms",
    grades: "Grade Levels",
    sections: "Class Sections",
    subjects: "Subjects",
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Academic Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Configure academic years, grades, sections, terms and subjects.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
        >
          <Plus size={18} />
          Add {activeTab === "years" ? "Academic Year" : activeTab === "grades" ? "Grade" : activeTab === "sections" ? "Section" : activeTab === "terms" ? "Term" : "Subject"}
        </button>
      </div>

      {/* Overview cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {tabConfig.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`rounded-xl border p-4 text-left transition ${
                activeTab === tab.key
                  ? "border-blue-300 bg-blue-50"
                  : "border-gray-200 bg-white hover:border-blue-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon
                  size={21}
                  className={
                    activeTab === tab.key
                      ? "text-blue-700"
                      : "text-gray-500"
                  }
                />
                <span className="text-xl font-bold text-gray-900">
                  {data[tab.key].length}
                </span>
              </div>
              <p className="mt-3 text-sm font-medium text-gray-700">
                {tab.label}
              </p>
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-gray-200">
        {tabConfig.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition ${
              activeTab === tab.key
                ? "border-blue-700 text-blue-700"
                : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Records */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 px-5 py-4">
          <h2 className="font-semibold text-gray-900">
            {titleMap[activeTab]}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {records.length} record(s)
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {records.map((record) => (
            <div
              key={record.id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div>
                <h3 className="font-semibold text-gray-900">
                  {record.name}
                </h3>
                <div className="mt-2 space-y-1 text-sm text-gray-600">
                  {getRecordDetails(record)}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(record)}
                  title="Edit"
                  className="rounded-lg p-2 text-blue-700 hover:bg-blue-50"
                >
                  <Pencil size={18} />
                </button>

                <button
                  onClick={() => deleteRecord(record)}
                  title="Delete"
                  className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}

          {records.length === 0 && (
            <div className="p-12 text-center">
              <BookOpen size={36} className="mx-auto text-gray-300" />
              <p className="mt-3 font-medium text-gray-700">
                No records available
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Add your first {activeTab.slice(0, -1)} to get started.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-auto w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">
                  {editingRecord ? "Edit" : "Add"} {titleMap[activeTab].replace(/s$/, "")}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the academic information below.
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
              {fields[activeTab].map((field) => (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    {field.label}
                  </label>

                  {field.type === "select" ? (
                    <select
                      required
                      value={formData[field.name] ?? ""}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          [field.name]: event.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >
                      <option value="">Select {field.label}</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      required
                      type={field.type ?? "text"}
                      value={formData[field.name] ?? ""}
                      onChange={(event) =>
                        setFormData({
                          ...formData,
                          [field.name]: event.target.value,
                        })
                      }
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                      placeholder={`Enter ${field.label.toLowerCase()}`}
                    />
                  )}
                </div>
              ))}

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
                  {editingRecord ? "Save Changes" : "Add Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusLabel({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Active: "bg-green-100 text-green-700",
    Upcoming: "bg-blue-100 text-blue-700",
    Completed: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] ?? "bg-gray-100 text-gray-600"
      }`}
    >
      {status}
    </span>
  );
}
