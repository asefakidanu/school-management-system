



import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  CalendarDays,
  Clock,
  Users,
  BookOpen,
  X,
} from "lucide-react";

type Day =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday";

interface TimetableEntry {
  id: string;
  day: Day;
  grade: string;
  section: string;
  subject: string;
  teacher: string;
  classroom: string;
  startTime: string;
  endTime: string;
}

const days: Day[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
];

const initialEntries: TimetableEntry[] = [
  {
    id: "1",
    day: "Monday",
    grade: "Grade 9",
    section: "A",
    subject: "Mathematics",
    teacher: "Abebe Kebede",
    classroom: "Room 101",
    startTime: "08:00",
    endTime: "08:40",
  },
  {
    id: "2",
    day: "Monday",
    grade: "Grade 9",
    section: "A",
    subject: "English",
    teacher: "Meron Alemu",
    classroom: "Room 101",
    startTime: "08:40",
    endTime: "09:20",
  },
  {
    id: "3",
    day: "Monday",
    grade: "Grade 9",
    section: "A",
    subject: "Biology",
    teacher: "Dawit Tesfaye",
    classroom: "Room 101",
    startTime: "09:20",
    endTime: "10:00",
  },
  {
    id: "4",
    day: "Tuesday",
    grade: "Grade 9",
    section: "A",
    subject: "Physics",
    teacher: "Hana Getachew",
    classroom: "Room 101",
    startTime: "08:00",
    endTime: "08:40",
  },
  {
    id: "5",
    day: "Tuesday",
    grade: "Grade 9",
    section: "A",
    subject: "Mathematics",
    teacher: "Abebe Kebede",
    classroom: "Room 101",
    startTime: "08:40",
    endTime: "09:20",
  },
  {
    id: "6",
    day: "Wednesday",
    grade: "Grade 9",
    section: "A",
    subject: "Chemistry",
    teacher: "Dawit Tesfaye",
    classroom: "Room 101",
    startTime: "08:00",
    endTime: "08:40",
  },
  {
    id: "7",
    day: "Thursday",
    grade: "Grade 9",
    section: "A",
    subject: "Geography",
    teacher: "Meron Alemu",
    classroom: "Room 101",
    startTime: "08:00",
    endTime: "08:40",
  },
  {
    id: "8",
    day: "Friday",
    grade: "Grade 9",
    section: "A",
    subject: "ICT",
    teacher: "Hana Getachew",
    classroom: "Computer Lab",
    startTime: "08:00",
    endTime: "08:40",
  },
  {
    id: "9",
    day: "Monday",
    grade: "Grade 10",
    section: "B",
    subject: "Mathematics",
    teacher: "Abebe Kebede",
    classroom: "Room 102",
    startTime: "08:00",
    endTime: "08:40",
  },
];

const subjects = [
  "Mathematics",
  "English",
  "Biology",
  "Chemistry",
  "Physics",
  "Geography",
  "History",
  "ICT",
];

const teachers = [
  "Abebe Kebede",
  "Meron Alemu",
  "Dawit Tesfaye",
  "Hana Getachew",
];

const emptyForm = {
  day: "Monday" as Day,
  grade: "Grade 9",
  section: "A",
  subject: "Mathematics",
  teacher: "Abebe Kebede",
  classroom: "Room 101",
  startTime: "08:00",
  endTime: "08:40",
};

export default function TimetablePage() {
  const [entries, setEntries] =
    useState<TimetableEntry[]>(initialEntries);

  const [selectedGrade, setSelectedGrade] = useState("Grade 9");
  const [selectedSection, setSelectedSection] = useState("A");
  const [selectedDay, setSelectedDay] = useState("All");
  const [search, setSearch] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const filteredEntries = useMemo(() => {
    return entries.filter((entry) => {
      const matchesGrade = entry.grade === selectedGrade;
      const matchesSection = entry.section === selectedSection;
      const matchesDay =
        selectedDay === "All" || entry.day === selectedDay;

      const matchesSearch =
        entry.subject.toLowerCase().includes(search.toLowerCase()) ||
        entry.teacher.toLowerCase().includes(search.toLowerCase()) ||
        entry.classroom.toLowerCase().includes(search.toLowerCase());

      return (
        matchesGrade &&
        matchesSection &&
        matchesDay &&
        matchesSearch
      );
    });
  }, [
    entries,
    selectedGrade,
    selectedSection,
    selectedDay,
    search,
  ]);

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  const openEditModal = (entry: TimetableEntry) => {
    setEditingId(entry.id);

    setFormData({
      day: entry.day,
      grade: entry.grade,
      section: entry.section,
      subject: entry.subject,
      teacher: entry.teacher,
      classroom: entry.classroom,
      startTime: entry.startTime,
      endTime: entry.endTime,
    });

    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.startTime >= formData.endTime) {
      alert("End time must be later than start time.");
      return;
    }

    const hasConflict = entries.some((entry) => {
      if (entry.id === editingId) return false;

      const sameClass =
        entry.grade === formData.grade &&
        entry.section === formData.section;

      const sameDay = entry.day === formData.day;

      const overlaps =
        formData.startTime < entry.endTime &&
        formData.endTime > entry.startTime;

      return sameClass && sameDay && overlaps;
    });

    if (hasConflict) {
      alert("This class already has a period at that time.");
      return;
    }

    const updatedEntry: TimetableEntry = {
      ...formData,
      id: editingId ?? crypto.randomUUID(),
    };

    if (editingId) {
      setEntries((prev) =>
        prev.map((entry) =>
          entry.id === editingId ? updatedEntry : entry
        )
      );
    } else {
      setEntries((prev) => [...prev, updatedEntry]);
    }

    setIsModalOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleDelete = (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this timetable period?"
    );

    if (!confirmed) return;

    setEntries((prev) =>
      prev.filter((entry) => entry.id !== id)
    );
  };

  const totalPeriods = filteredEntries.length;
  const assignedTeachers = new Set(
    filteredEntries.map((entry) => entry.teacher)
  ).size;
  const scheduledDays = new Set(
    filteredEntries.map((entry) => entry.day)
  ).size;

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Timetable Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage class schedules for Grades 9–12.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Period
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Periods"
          value={totalPeriods}
          icon={<Clock size={22} />}
          color="blue"
        />
        <SummaryCard
          title="Teachers Assigned"
          value={assignedTeachers}
          icon={<Users size={22} />}
          color="green"
        />
        <SummaryCard
          title="Scheduled Days"
          value={scheduledDays}
          icon={<CalendarDays size={22} />}
          color="purple"
        />
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-gray-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Grade
            </label>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className={inputClass}
            >
              <option>Grade 9</option>
              <option>Grade 10</option>
              <option>Grade 11</option>
              <option>Grade 12</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Section
            </label>
            <select
              value={selectedSection}
              onChange={(e) => setSelectedSection(e.target.value)}
              className={inputClass}
            >
              <option>A</option>
              <option>B</option>
              <option>C</option>
              <option>D</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Day
            </label>
            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className={inputClass}
            >
              <option value="All">All Days</option>
              {days.map((day) => (
                <option key={day}>{day}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Search
            </label>
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Subject or teacher..."
                className={`${inputClass} pl-9`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Timetable */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="border-b border-gray-200 p-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-gray-800">
              {selectedGrade} - Section {selectedSection}
            </h2>
            <span className="text-sm text-gray-500">
              {totalPeriods} periods scheduled
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-212.5 text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-semibold">Day</th>
                <th className="px-4 py-3 font-semibold">Time</th>
                <th className="px-4 py-3 font-semibold">Subject</th>
                <th className="px-4 py-3 font-semibold">Teacher</th>
                <th className="px-4 py-3 font-semibold">Classroom</th>
                <th className="px-4 py-3 text-right font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredEntries
                .slice()
                .sort((a, b) => {
                  const dayDifference =
                    days.indexOf(a.day) - days.indexOf(b.day);

                  return dayDifference ||
                    a.startTime.localeCompare(b.startTime);
                })
                .map((entry) => (
                  <tr key={entry.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">
                      {entry.day}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-gray-600">
                      {entry.startTime} - {entry.endTime}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <BookOpen size={16} className="text-blue-600" />
                        <span className="font-medium text-gray-800">
                          {entry.subject}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {entry.teacher}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      {entry.classroom}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => openEditModal(entry)}
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

              {filteredEntries.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-gray-500"
                  >
                    No timetable periods found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {editingId ? "Edit Period" : "Add New Period"}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Enter the class schedule details.
                </p>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Day">
                  <select
                    value={formData.day}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        day: e.target.value as Day,
                      })
                    }
                    className={inputClass}
                  >
                    {days.map((day) => (
                      <option key={day}>{day}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Grade">
                  <select
                    value={formData.grade}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        grade: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Grade 9</option>
                    <option>Grade 10</option>
                    <option>Grade 11</option>
                    <option>Grade 12</option>
                  </select>
                </FormField>

                <FormField label="Section">
                  <select
                    value={formData.section}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        section: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>A</option>
                    <option>B</option>
                    <option>C</option>
                    <option>D</option>
                  </select>
                </FormField>

                <FormField label="Subject">
                  <select
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        subject: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    {subjects.map((subject) => (
                      <option key={subject}>{subject}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Teacher">
                  <select
                    value={formData.teacher}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        teacher: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    {teachers.map((teacher) => (
                      <option key={teacher}>{teacher}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Classroom">
                  <input
                    required
                    value={formData.classroom}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        classroom: e.target.value,
                      })
                    }
                    placeholder="e.g. Room 101"
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Start Time">
                  <input
                    required
                    type="time"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        startTime: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="End Time">
                  <input
                    required
                    type="time"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        endTime: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="flex justify-end gap-3 border-t border-gray-100 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  {editingId ? "Save Changes" : "Add Period"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable summary card
interface SummaryCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: "blue" | "green" | "purple";
}

function SummaryCard({
  title,
  value,
  icon,
  color,
}: SummaryCardProps) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-800">
            {value}
          </h3>
        </div>

        <div className={`rounded-lg p-3 ${colors[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

// Reusable form field
interface FormFieldProps {
  label: string;
  children: React.ReactNode;
}

function FormField({ label, children }: FormFieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}
