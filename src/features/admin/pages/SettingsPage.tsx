


import { useState } from "react";
import {
  School,
  CalendarDays,
  ShieldCheck,
  Bell,
  Settings,
  Save,
  Upload,
//   Mail,
//   Phone,
  MapPin,
  Check,
} from "lucide-react";

type SettingsTab =
  | "school"
  | "academic"
  | "users"
  | "notifications"
  | "system";

interface SchoolProfile {
  schoolName: string;
  email: string;
  phone: string;
  region: string;
  city: string;
  address: string;
  website: string;
}

const tabs = [
  { id: "school", label: "School Profile", icon: School },
  { id: "academic", label: "Academic Settings", icon: CalendarDays },
  { id: "users", label: "User & Roles", icon: ShieldCheck },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "system", label: "System Preferences", icon: Settings },
] as const;

export default function SettingsPage() {
  const [activeTab, setActiveTab] =
    useState<SettingsTab>("school");

  const [school, setSchool] = useState<SchoolProfile>({
    schoolName: "Ethiopian Secondary School",
    email: "info@school.edu.et",
    phone: "+251911000000",
    region: "Amhara",
    city: "Finote Selam",
    address: "Finote Selam, Amhara, Ethiopia",
    website: "",
  });

  const [academic, setAcademic] = useState({
    academicYear: "2018 E.C.",
    currentTerm: "Term 2",
    startDate: "2025-09-11",
    endDate: "2026-06-30",
    passingMark: "50",
    maximumMark: "100",
  });

  const [notifications, setNotifications] = useState({
    studentAnnouncements: true,
    attendanceAlerts: true,
    examinationResults: true,
    teacherAnnouncements: true,
    familyNotifications: true,
  });

  const [system, setSystem] = useState({
    language: "English",
    dateFormat: "DD/MM/YYYY",
    timezone: "Africa/Addis_Ababa",
    academicCalendar: "Ethiopian Calendar (E.C.)",
  });

  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = () => {
    // Demo only: later we will save these settings to the backend.
    setSavedMessage("Settings saved successfully!");

    window.setTimeout(() => {
      setSavedMessage("");
    }, 3000);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const updateSchool = (
    field: keyof SchoolProfile,
    value: string
  ) => {
    setSchool((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          System Settings
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage school information and system configuration.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Sidebar */}
        <div className="h-fit rounded-xl border border-gray-200 bg-white p-3">
          <div className="mb-3 px-3 py-2">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Settings Menu
            </h2>
          </div>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition ${
                    active
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon size={19} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Settings Content */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 lg:col-span-3">
          {/* School Profile */}
          {activeTab === "school" && (
            <div className="space-y-6">
              <SectionHeader
                title="School Profile"
                description="Manage your school's basic information."
              />

              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <School size={35} />
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      alert("Logo upload will be connected later.")
                    }
                    className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                  >
                    <Upload size={16} />
                    Upload Logo
                  </button>
                  <p className="mt-2 text-xs text-gray-400">
                    PNG or JPG. Logo upload will be implemented later.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="School Name">
                  <input
                    value={school.schoolName}
                    onChange={(e) =>
                      updateSchool("schoolName", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Email Address">
                  <input
                    type="email"
                    value={school.email}
                    onChange={(e) =>
                      updateSchool("email", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Phone Number">
                  <input
                    value={school.phone}
                    onChange={(e) =>
                      updateSchool("phone", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Website">
                  <input
                    value={school.website}
                    onChange={(e) =>
                      updateSchool("website", e.target.value)
                    }
                    placeholder="https://example.com"
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Region">
                  <input
                    value={school.region}
                    onChange={(e) =>
                      updateSchool("region", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="City / Town">
                  <input
                    value={school.city}
                    onChange={(e) =>
                      updateSchool("city", e.target.value)
                    }
                    className={inputClass}
                  />
                </FormField>

                <div className="sm:col-span-2">
                  <FormField label="School Address">
                    <textarea
                      rows={3}
                      value={school.address}
                      onChange={(e) =>
                        updateSchool("address", e.target.value)
                      }
                      className={inputClass}
                    />
                  </FormField>
                </div>
              </div>
            </div>
          )}

          {/* Academic Settings */}
          {activeTab === "academic" && (
            <div className="space-y-6">
              <SectionHeader
                title="Academic Settings"
                description="Configure academic year, terms and grading."
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Academic Year">
                  <select
                    value={academic.academicYear}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        academicYear: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>2017 E.C.</option>
                    <option>2018 E.C.</option>
                    <option>2019 E.C.</option>
                  </select>
                </FormField>

                <FormField label="Current Term">
                  <select
                    value={academic.currentTerm}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        currentTerm: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Term 1</option>
                    <option>Term 2</option>
                    <option>Term 3</option>
                  </select>
                </FormField>

                <FormField label="Academic Start Date">
                  <input
                    type="date"
                    value={academic.startDate}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        startDate: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Academic End Date">
                  <input
                    type="date"
                    value={academic.endDate}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        endDate: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Passing Mark (%)">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={academic.passingMark}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        passingMark: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>

                <FormField label="Maximum Mark">
                  <input
                    type="number"
                    min="1"
                    value={academic.maximumMark}
                    onChange={(e) =>
                      setAcademic({
                        ...academic,
                        maximumMark: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </FormField>
              </div>

              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
                <p className="font-medium">Grading configuration</p>
                <p className="mt-1 text-blue-700">
                  These are configurable example values. The school
                  should confirm its official grading policy before
                  using them for actual student results.
                </p>
              </div>
            </div>
          )}

          {/* User and Role Settings */}
          {activeTab === "users" && (
            <div className="space-y-5">
              <SectionHeader
                title="User & Role Settings"
                description="Review the system roles and their access."
              />

              {[
                {
                  role: "Administrator",
                  description: "Full access to school management.",
                  permissions: "Manage all modules and users",
                },
                {
                  role: "Teacher",
                  description: "Access assigned classes and subjects.",
                  permissions: "Attendance, marks, assignments",
                },
                {
                  role: "Student",
                  description: "Access personal academic information.",
                  permissions: "Results, timetable, assignments",
                },
                {
                  role: "Family",
                  description: "Monitor linked children's progress.",
                  permissions: "Attendance, results, announcements",
                },
              ].map((item) => (
                <div
                  key={item.role}
                  className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                    <p className="mt-2 text-xs text-blue-600">
                      {item.permissions}
                    </p>
                  </div>

                  <span className="w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                    Active
                  </span>
                </div>
              ))}

              <p className="text-xs text-gray-500">
                Role permissions are displayed for reference.
                Actual permission management will be implemented
                through backend authorization.
              </p>
            </div>
          )}

          {/* Notifications */}
          {activeTab === "notifications" && (
            <div className="space-y-6">
              <SectionHeader
                title="Notification Settings"
                description="Choose which school notifications should be enabled."
              />

              <div className="space-y-4">
                {[
                  {
                    key: "studentAnnouncements",
                    label: "Student Announcements",
                    description: "Send announcements to students.",
                  },
                  {
                    key: "attendanceAlerts",
                    label: "Attendance Alerts",
                    description: "Notify families about student attendance.",
                  },
                  {
                    key: "examinationResults",
                    label: "Examination Results",
                    description: "Notify students when results are published.",
                  },
                  {
                    key: "teacherAnnouncements",
                    label: "Teacher Announcements",
                    description: "Notify teachers about school updates.",
                  },
                  {
                    key: "familyNotifications",
                    label: "Family Notifications",
                    description: "Send important updates to families.",
                  },
                ].map((item) => {
                  const key =
                    item.key as keyof typeof notifications;

                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4"
                    >
                      <div>
                        <h3 className="text-sm font-medium text-gray-800">
                          {item.label}
                        </h3>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        role="switch"
                        aria-checked={notifications[key]}
                        onClick={() =>
                          setNotifications((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                          notifications[key]
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                            notifications[key]
                              ? "left-6"
                              : "left-1"
                          }`}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* System Preferences */}
          {activeTab === "system" && (
            <div className="space-y-6">
              <SectionHeader
                title="System Preferences"
                description="Configure language, date and regional preferences."
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="System Language">
                  <select
                    value={system.language}
                    onChange={(e) =>
                      setSystem({
                        ...system,
                        language: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>English</option>
                    <option>Amharic</option>
                  </select>
                </FormField>

                <FormField label="Date Format">
                  <select
                    value={system.dateFormat}
                    onChange={(e) =>
                      setSystem({
                        ...system,
                        dateFormat: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>DD/MM/YYYY</option>
                    <option>MM/DD/YYYY</option>
                    <option>YYYY-MM-DD</option>
                  </select>
                </FormField>

                <FormField label="Timezone">
                  <select
                    value={system.timezone}
                    onChange={(e) =>
                      setSystem({
                        ...system,
                        timezone: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option value="Africa/Addis_Ababa">
                      Africa/Addis Ababa (UTC+3)
                    </option>
                    <option value="UTC">UTC</option>
                  </select>
                </FormField>

                <FormField label="Academic Calendar">
                  <select
                    value={system.academicCalendar}
                    onChange={(e) =>
                      setSystem({
                        ...system,
                        academicCalendar: e.target.value,
                      })
                    }
                    className={inputClass}
                  >
                    <option>Ethiopian Calendar (E.C.)</option>
                    <option>Gregorian Calendar (G.C.)</option>
                  </select>
                </FormField>
              </div>

              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <MapPin size={18} />
                  <span className="text-sm font-medium">
                    Regional Configuration
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Current timezone: Africa/Addis_Ababa. The
                  selected date and calendar preferences are
                  configuration options; full date conversion
                  support will be implemented later.
                </p>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 flex flex-col gap-3 border-t border-gray-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {savedMessage && (
                <p className="flex items-center gap-2 text-sm font-medium text-green-600">
                  <Check size={17} />
                  {savedMessage}
                </p>
              )}
            </div>

            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              <Save size={17} />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  description: string;
}

function SectionHeader({
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="border-b border-gray-100 pb-4">
      <h2 className="text-lg font-semibold text-gray-800">
        {title}
      </h2>
      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>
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
      <label className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}
