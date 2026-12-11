


import { useMemo, useState } from "react";
import {
  Wallet,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  CreditCard,
//   Users,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Receipt,
} from "lucide-react";

type TabKey = "overview" | "structures" | "studentFees" | "payments";
type PaymentMethod = "Cash" | "Bank Transfer" | "Mobile Banking";
type FeeStatus = "Paid" | "Partial" | "Unpaid";

interface FeeStructure {
  id: string;
  name: string;
  grade: string;
  amount: number;
  academicYear: string;
  description: string;
}

interface StudentFee {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  section: string;
  feeName: string;
  totalAmount: number;
  paidAmount: number;
  dueDate: string;
}

interface Payment {
  id: string;
  studentName: string;
  feeName: string;
  amount: number;
  method: PaymentMethod;
  reference: string;
  date: string;
}

const initialStructures: FeeStructure[] = [
  {
    id: "FEE-001",
    name: "Registration Fee",
    grade: "Grade 9",
    amount: 500,
    academicYear: "2018 E.C.",
    description: "Annual registration",
  },
  {
    id: "FEE-002",
    name: "Library Fee",
    grade: "Grade 9",
    amount: 300,
    academicYear: "2018 E.C.",
    description: "Library services",
  },
  {
    id: "FEE-003",
    name: "Laboratory Fee",
    grade: "Grade 10",
    amount: 700,
    academicYear: "2018 E.C.",
    description: "Science laboratory",
  },
  {
    id: "FEE-004",
    name: "Registration Fee",
    grade: "Grade 11",
    amount: 500,
    academicYear: "2018 E.C.",
    description: "Annual registration",
  },
];

const initialStudentFees: StudentFee[] = [
  {
    id: "SF-001",
    studentId: "STU-2026-001",
    studentName: "Abebe Kebede",
    grade: "Grade 9",
    section: "A",
    feeName: "Registration Fee",
    totalAmount: 500,
    paidAmount: 500,
    dueDate: "2026-12-30",
  },
  {
    id: "SF-002",
    studentId: "STU-2026-002",
    studentName: "Meron Alemu",
    grade: "Grade 10",
    section: "B",
    feeName: "Laboratory Fee",
    totalAmount: 700,
    paidAmount: 300,
    dueDate: "2026-12-30",
  },
  {
    id: "SF-003",
    studentId: "STU-2026-003",
    studentName: "Dawit Tesfaye",
    grade: "Grade 11",
    section: "A",
    feeName: "Registration Fee",
    totalAmount: 500,
    paidAmount: 0,
    dueDate: "2026-12-30",
  },
  {
    id: "SF-004",
    studentId: "STU-2026-004",
    studentName: "Hana Getachew",
    grade: "Grade 12",
    section: "C",
    feeName: "Library Fee",
    totalAmount: 300,
    paidAmount: 300,
    dueDate: "2026-12-30",
  },
];

const initialPayments: Payment[] = [
  {
    id: "PAY-001",
    studentName: "Abebe Kebede",
    feeName: "Registration Fee",
    amount: 500,
    method: "Cash",
    reference: "CASH-001",
    date: "2026-12-01",
  },
  {
    id: "PAY-002",
    studentName: "Meron Alemu",
    feeName: "Laboratory Fee",
    amount: 300,
    method: "Bank Transfer",
    reference: "BANK-002",
    date: "2026-12-03",
  },
  {
    id: "PAY-003",
    studentName: "Hana Getachew",
    feeName: "Library Fee",
    amount: 300,
    method: "Mobile Banking",
    reference: "MOB-003",
    date: "2026-12-05",
  },
];

const formatMoney = (amount: number) =>
  `ETB ${amount.toLocaleString("en-ET")}`;

const getStatus = (fee: StudentFee): FeeStatus => {
  if (fee.paidAmount >= fee.totalAmount) return "Paid";
  if (fee.paidAmount > 0) return "Partial";
  return "Unpaid";
};

export default function FeesPaymentsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");

  const [structures, setStructures] =
    useState<FeeStructure[]>(initialStructures);

  const [studentFees, setStudentFees] =
    useState<StudentFee[]>(initialStudentFees);

  const [payments, setPayments] =
    useState<Payment[]>(initialPayments);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showStructureModal, setShowStructureModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [editingStructure, setEditingStructure] =
    useState<FeeStructure | null>(null);

  const [selectedFee, setSelectedFee] = useState<StudentFee | null>(null);

  const [structureForm, setStructureForm] = useState({
    name: "",
    grade: "Grade 9",
    amount: "",
    academicYear: "2018 E.C.",
    description: "",
  });

  const [assignForm, setAssignForm] = useState({
    studentId: "STU-2026-001",
    feeId: "",
    dueDate: "",
  });

  const [paymentForm, setPaymentForm] = useState({
    amount: "",
    method: "Cash" as PaymentMethod,
    reference: "",
  });

  const totalExpected = studentFees.reduce(
    (sum, fee) => sum + fee.totalAmount,
    0
  );

  const totalCollected = studentFees.reduce(
    (sum, fee) => sum + fee.paidAmount,
    0
  );

  const outstanding = totalExpected - totalCollected;

  const paidCount = studentFees.filter(
    (fee) => getStatus(fee) === "Paid"
  ).length;

  const filteredStudentFees = useMemo(() => {
    return studentFees.filter((fee) => {
      const matchesSearch =
        fee.studentName.toLowerCase().includes(search.toLowerCase()) ||
        fee.studentId.toLowerCase().includes(search.toLowerCase()) ||
        fee.feeName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || getStatus(fee) === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [studentFees, search, statusFilter]);

  const filteredStructures = structures.filter((fee) =>
    `${fee.name} ${fee.grade}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const filteredPayments = payments.filter((payment) =>
    `${payment.studentName} ${payment.reference} ${payment.feeName}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const students = [
    {
      id: "STU-2026-001",
      name: "Abebe Kebede",
      grade: "Grade 9",
      section: "A",
    },
    {
      id: "STU-2026-002",
      name: "Meron Alemu",
      grade: "Grade 10",
      section: "B",
    },
    {
      id: "STU-2026-003",
      name: "Dawit Tesfaye",
      grade: "Grade 11",
      section: "A",
    },
    {
      id: "STU-2026-004",
      name: "Hana Getachew",
      grade: "Grade 12",
      section: "C",
    },
  ];

  const resetStructureForm = () => {
    setStructureForm({
      name: "",
      grade: "Grade 9",
      amount: "",
      academicYear: "2018 E.C.",
      description: "",
    });
    setEditingStructure(null);
  };

  const openAddStructure = () => {
    resetStructureForm();
    setShowStructureModal(true);
  };

  const openEditStructure = (structure: FeeStructure) => {
    setEditingStructure(structure);
    setStructureForm({
      name: structure.name,
      grade: structure.grade,
      amount: String(structure.amount),
      academicYear: structure.academicYear,
      description: structure.description,
    });
    setShowStructureModal(true);
  };

  const saveStructure = (e: React.FormEvent) => {
    e.preventDefault();

    const amount = Number(structureForm.amount);

    if (!structureForm.name.trim() || amount <= 0 || !Number.isFinite(amount)) {
      alert("Enter a valid fee name and amount.");
      return;
    }

    if (editingStructure) {
      setStructures((current) =>
        current.map((item) =>
          item.id === editingStructure.id
            ? { ...item, ...structureForm, amount }
            : item
        )
      );
    } else {
      setStructures((current) => [
        ...current,
        {
          id: `FEE-${Date.now()}`,
          ...structureForm,
          amount,
        },
      ]);
    }

    setShowStructureModal(false);
    resetStructureForm();
  };

  const deleteStructure = (id: string) => {
    const structure = structures.find((item) => item.id === id);
    if (!structure) return;

    const isAssigned = studentFees.some(
      (fee) => fee.feeName === structure.name
    );

    if (isAssigned) {
      alert("This fee is assigned to students. You cannot delete it yet.");
      return;
    }

    if (confirm("Are you sure you want to delete this fee structure?")) {
      setStructures((current) =>
        current.filter((item) => item.id !== id)
      );
    }
  };

  const assignFee = (e: React.FormEvent) => {
    e.preventDefault();

    const student = students.find(
      (item) => item.id === assignForm.studentId
    );

    const structure = structures.find(
      (item) => item.id === assignForm.feeId
    );

    if (!student || !structure || !assignForm.dueDate) {
      alert("Please complete all required fields.");
      return;
    }

    const alreadyAssigned = studentFees.some(
      (fee) =>
        fee.studentId === student.id &&
        fee.feeName === structure.name
    );

    if (alreadyAssigned) {
      alert("This fee has already been assigned to this student.");
      return;
    }

    setStudentFees((current) => [
      ...current,
      {
        id: `SF-${Date.now()}`,
        studentId: student.id,
        studentName: student.name,
        grade: student.grade,
        section: student.section,
        feeName: structure.name,
        totalAmount: structure.amount,
        paidAmount: 0,
        dueDate: assignForm.dueDate,
      },
    ]);

    setShowAssignModal(false);
    setAssignForm({
      studentId: "STU-2026-001",
      feeId: "",
      dueDate: "",
    });
  };

  const openPaymentModal = (fee: StudentFee) => {
    setSelectedFee(fee);
    setPaymentForm({
      amount: "",
      method: "Cash",
      reference: "",
    });
    setShowPaymentModal(true);
  };

  const recordPayment = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFee) return;

    const amount = Number(paymentForm.amount);
    const remaining = selectedFee.totalAmount - selectedFee.paidAmount;

    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      amount > remaining
    ) {
      alert(`Enter an amount between 1 and ${formatMoney(remaining)}.`);
      return;
    }

    setStudentFees((current) =>
      current.map((fee) =>
        fee.id === selectedFee.id
          ? { ...fee, paidAmount: fee.paidAmount + amount }
          : fee
      )
    );

    setPayments((current) => [
      {
        id: `PAY-${Date.now()}`,
        studentName: selectedFee.studentName,
        feeName: selectedFee.feeName,
        amount,
        method: paymentForm.method,
        reference: paymentForm.reference || `REF-${Date.now()}`,
        date: new Date().toISOString().split("T")[0],
      },
      ...current,
    ]);

    setShowPaymentModal(false);
    setSelectedFee(null);
  };

  const tabs: { key: TabKey; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "structures", label: "Fee Structures" },
    { key: "studentFees", label: "Student Fees" },
    { key: "payments", label: "Payments" },
  ];

  const statusStyle = (status: FeeStatus) => {
    if (status === "Paid") return "bg-green-100 text-green-700";
    if (status === "Partial") return "bg-amber-100 text-amber-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Fees & Payments
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage student fees, payments and outstanding balances.
          </p>
        </div>

        <button
          onClick={() => {
            if (activeTab === "structures") openAddStructure();
            else if (activeTab === "studentFees") setShowAssignModal(true);
            else if (activeTab === "payments") {
              const unpaidFee = studentFees.find(
                (fee) => getStatus(fee) !== "Paid"
              );
              if (unpaidFee) openPaymentModal(unpaidFee);
              else alert("There are no outstanding fees.");
            } else {
              setActiveTab("structures");
              openAddStructure();
            }
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          {activeTab === "structures"
            ? "Add Fee Structure"
            : activeTab === "studentFees"
              ? "Assign Fee"
              : activeTab === "payments"
                ? "Record Payment"
                : "Add Fee Structure"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Expected",
            value: formatMoney(totalExpected),
            icon: Wallet,
            color: "bg-blue-100 text-blue-600",
          },
          {
            label: "Total Collected",
            value: formatMoney(totalCollected),
            icon: TrendingUp,
            color: "bg-green-100 text-green-600",
          },
          {
            label: "Outstanding",
            value: formatMoney(outstanding),
            icon: AlertCircle,
            color: "bg-amber-100 text-amber-600",
          },
          {
            label: "Fully Paid Fees",
            value: `${paidCount} / ${studentFees.length}`,
            icon: CheckCircle,
            color: "bg-purple-100 text-purple-600",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.label}</p>
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={20} />
                </div>
              </div>
              <h2 className="mt-3 text-xl font-bold text-gray-800">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      <div className="border-b border-gray-200">
        <div className="flex flex-wrap gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key);
                setSearch("");
                setStatusFilter("All");
              }}
              className={`border-b-2 pb-3 text-sm font-medium ${
                activeTab === tab.key
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab !== "overview" && (
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search records..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          {activeTab === "studentFees" && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none"
            >
              <option value="All">All statuses</option>
              <option value="Paid">Paid</option>
              <option value="Partial">Partial</option>
              <option value="Unpaid">Unpaid</option>
            </select>
          )}
        </div>
      )}

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-gray-800">
              Collection Summary
            </h2>

            <div className="mb-3 flex justify-between text-sm">
              <span className="text-gray-500">Collected</span>
              <span className="font-semibold text-gray-800">
                {formatMoney(totalCollected)}
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-green-500"
                style={{
                  width: `${
                    totalExpected > 0
                      ? (totalCollected / totalExpected) * 100
                      : 0
                  }%`,
                }}
              />
            </div>

            <div className="mt-3 flex justify-between text-xs text-gray-500">
              <span>
                {totalExpected > 0
                  ? ((totalCollected / totalExpected) * 100).toFixed(1)
                  : "0"}% collected
              </span>
              <span>{formatMoney(outstanding)} remaining</span>
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="mb-4 font-semibold text-gray-800">
              Fee Payment Status
            </h2>

            {(["Paid", "Partial", "Unpaid"] as FeeStatus[]).map(
              (status) => {
                const count = studentFees.filter(
                  (fee) => getStatus(fee) === status
                ).length;

                return (
                  <div
                    key={status}
                    className="mb-4 flex items-center justify-between last:mb-0"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(status)}`}
                      >
                        {status}
                      </span>
                      <span className="text-sm text-gray-600">
                        {count} student fees
                      </span>
                    </div>
                    <span className="font-semibold text-gray-800">
                      {studentFees.length
                        ? `${Math.round((count / studentFees.length) * 100)}%`
                        : "0%"}
                    </span>
                  </div>
                );
              }
            )}
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-gray-800">
                Recent Payments
              </h2>
              <button
                onClick={() => setActiveTab("payments")}
                className="text-sm font-medium text-blue-600 hover:underline"
              >
                View all
              </button>
            </div>

            {payments.slice(0, 4).map((payment) => (
              <div
                key={payment.id}
                className="flex flex-col gap-2 border-b border-gray-100 py-3 last:border-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-green-100 p-2 text-green-600">
                    <Receipt size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {payment.studentName}
                    </p>
                    <p className="text-xs text-gray-500">
                      {payment.feeName} · {payment.date}
                    </p>
                  </div>
                </div>
                <span className="font-semibold text-green-600">
                  +{formatMoney(payment.amount)}
                </span>
              </div>
            ))}

            {payments.length === 0 && (
              <p className="py-6 text-center text-sm text-gray-500">
                No payments recorded yet.
              </p>
            )}
          </div>
        </div>
      )}

      {activeTab === "structures" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Fee Name</th>
                  <th className="px-5 py-4">Grade</th>
                  <th className="px-5 py-4">Academic Year</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Description</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStructures.map((fee) => (
                  <tr key={fee.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-800">
                      {fee.name}
                    </td>
                    <td className="px-5 py-4 text-gray-600">{fee.grade}</td>
                    <td className="px-5 py-4 text-gray-600">
                      {fee.academicYear}
                    </td>
                    <td className="px-5 py-4 font-semibold">
                      {formatMoney(fee.amount)}
                    </td>
                    <td className="px-5 py-4 text-gray-500">
                      {fee.description || "-"}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openEditStructure(fee)}
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                          title="Edit"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteStructure(fee.id)}
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredStructures.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              No fee structures found.
            </p>
          )}
        </div>
      )}

      {activeTab === "studentFees" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Grade</th>
                  <th className="px-5 py-4">Fee</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Paid</th>
                  <th className="px-5 py-4">Balance</th>
                  <th className="px-5 py-4">Due Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudentFees.map((fee) => {
                  const status = getStatus(fee);
                  const balance = fee.totalAmount - fee.paidAmount;

                  return (
                    <tr key={fee.id} className="hover:bg-gray-50">
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-800">
                          {fee.studentName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {fee.studentId}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {fee.grade} - {fee.section}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {fee.feeName}
                      </td>
                      <td className="px-5 py-4">
                        {formatMoney(fee.totalAmount)}
                      </td>
                      <td className="px-5 py-4 text-green-600">
                        {formatMoney(fee.paidAmount)}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-800">
                        {formatMoney(balance)}
                      </td>
                      <td className="px-5 py-4 text-gray-600">
                        {fee.dueDate}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(status)}`}
                        >
                          {status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {status !== "Paid" && (
                          <button
                            onClick={() => openPaymentModal(fee)}
                            className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-100"
                          >
                            Pay
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredStudentFees.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              No student fees found.
            </p>
          )}
        </div>
      )}

      {activeTab === "payments" && (
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-4">Payment ID</th>
                  <th className="px-5 py-4">Student</th>
                  <th className="px-5 py-4">Fee</th>
                  <th className="px-5 py-4">Amount</th>
                  <th className="px-5 py-4">Method</th>
                  <th className="px-5 py-4">Reference</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4 font-medium text-gray-700">
                      {payment.id}
                    </td>
                    <td className="px-5 py-4 text-gray-800">
                      {payment.studentName}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {payment.feeName}
                    </td>
                    <td className="px-5 py-4 font-semibold text-green-600">
                      {formatMoney(payment.amount)}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {payment.method}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {payment.reference}
                    </td>
                    <td className="px-5 py-4 text-gray-600">
                      {payment.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredPayments.length === 0 && (
            <p className="p-8 text-center text-sm text-gray-500">
              No payment records found.
            </p>
          )}
        </div>
      )}

      {showStructureModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={saveStructure}
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                {editingStructure ? "Edit Fee Structure" : "Add Fee Structure"}
              </h2>
              <button
                type="button"
                onClick={() => setShowStructureModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Fee Name
                </label>
                <input
                  required
                  value={structureForm.name}
                  onChange={(e) =>
                    setStructureForm({
                      ...structureForm,
                      name: e.target.value,
                    })
                  }
                  placeholder="e.g. Registration Fee"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Grade
                  </label>
                  <select
                    value={structureForm.grade}
                    onChange={(e) =>
                      setStructureForm({
                        ...structureForm,
                        grade: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  >
                    {["Grade 9", "Grade 10", "Grade 11", "Grade 12"].map(
                      (grade) => (
                        <option key={grade}>{grade}</option>
                      )
                    )}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-gray-700">
                    Amount (ETB)
                  </label>
                  <input
                    required
                    min="1"
                    type="number"
                    value={structureForm.amount}
                    onChange={(e) =>
                      setStructureForm({
                        ...structureForm,
                        amount: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Academic Year
                </label>
                <input
                  required
                  value={structureForm.academicYear}
                  onChange={(e) =>
                    setStructureForm({
                      ...structureForm,
                      academicYear: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Description
                </label>
                <textarea
                  value={structureForm.description}
                  onChange={(e) =>
                    setStructureForm({
                      ...structureForm,
                      description: e.target.value,
                    })
                  }
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowStructureModal(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Save Fee
              </button>
            </div>
          </form>
        </div>
      )}

      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={assignFee}
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Assign Fee to Student
              </h2>
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Student
                </label>
                <select
                  value={assignForm.studentId}
                  onChange={(e) =>
                    setAssignForm({
                      ...assignForm,
                      studentId: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                >
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} - {student.grade} {student.section}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Fee Structure
                </label>
                <select
                  required
                  value={assignForm.feeId}
                  onChange={(e) =>
                    setAssignForm({
                      ...assignForm,
                      feeId: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                >
                  <option value="">Select fee</option>
                  {structures.map((structure) => (
                    <option key={structure.id} value={structure.id}>
                      {structure.name} - {structure.grade} -{" "}
                      {formatMoney(structure.amount)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Due Date
                </label>
                <input
                  required
                  type="date"
                  value={assignForm.dueDate}
                  onChange={(e) =>
                    setAssignForm({
                      ...assignForm,
                      dueDate: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAssignModal(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Assign Fee
              </button>
            </div>
          </form>
        </div>
      )}

      {showPaymentModal && selectedFee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form
            onSubmit={recordPayment}
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-800">
                Record Payment
              </h2>
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mb-5 rounded-lg bg-gray-50 p-4">
              <p className="font-medium text-gray-800">
                {selectedFee.studentName}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {selectedFee.feeName}
              </p>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-gray-500">Outstanding balance</span>
                <span className="font-bold text-red-600">
                  {formatMoney(
                    selectedFee.totalAmount - selectedFee.paidAmount
                  )}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Payment Amount (ETB)
                </label>
                <input
                  required
                  min="1"
                  max={selectedFee.totalAmount - selectedFee.paidAmount}
                  type="number"
                  value={paymentForm.amount}
                  onChange={(e) =>
                    setPaymentForm({
                      ...paymentForm,
                      amount: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Payment Method
                </label>
                <select
                  value={paymentForm.method}
                  onChange={(e) =>
                    setPaymentForm({
                      ...paymentForm,
                      method: e.target.value as PaymentMethod,
                    })
                  }
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                >
                  <option value="Cash">Cash</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Mobile Banking">Mobile Banking</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Reference Number (Optional)
                </label>
                <input
                  value={paymentForm.reference}
                  onChange={(e) =>
                    setPaymentForm({
                      ...paymentForm,
                      reference: e.target.value,
                    })
                  }
                  placeholder="Enter receipt or transaction reference"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPaymentModal(false)}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
              >
                <CreditCard size={16} />
                Save Payment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
