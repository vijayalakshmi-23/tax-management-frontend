import React, { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer
} from "recharts";
import jsPDF from "jspdf";

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ef4444"];

export default function TaxCalculator() {
  const [income, setIncome] = useState("");
  const [ded80C, setDed80C] = useState("");
  const [ded80D, setDed80D] = useState("");
  const [tax, setTax] = useState(0);
  const [proof, setProof] = useState(null);
useEffect(() => {
  fetch("http://localhost:5000/api/tax")
    .then(res => res.json())
    .then(data => {
      setIncome(data.annualSalary);
      setDed80C(data.deductions);
      setTax(data.taxPayable);
    })
    .catch(err => {
      console.log("Backend not connected", err);
    });
}, []);

 const calculateTax = () => {
  const inc = Number(income || 0);
  const totalDed = Number(ded80C || 0) + Number(ded80D || 0);
  const taxable = Math.max(0, inc - totalDed);
  const calculatedTax = taxable * 0.075;

  setTax(calculatedTax);

  // 🔥 Backend API call
  fetch("http://localhost:5000/api/tax", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      income,
      ded80C,
      ded80D,
      tax: calculatedTax,
    }),
  })
    .then(res => res.json())
    .then(data => console.log("Saved:", data))
    .catch(err => console.log("Error saving:", err));
};

 const downloadPDF = () => {
  const doc = new jsPDF();

  // ===== Header Background =====
  doc.setFillColor(37, 99, 235); // blue
  doc.rect(0, 0, 210, 30, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(18);
  doc.text("TAX PAYMENT BILL", 105, 20, { align: "center" });

  // ===== Content Box =====
  doc.setFillColor(245, 247, 250);
  doc.rect(10, 40, 190, 140, "F");

  doc.setTextColor(0, 0, 0);
  doc.setFontSize(12);

  let y = 60;

  const labelX = 25;
  const valueX = 140;

  doc.text("Employee Name", labelX, y);
  doc.text("VIJAYALAKSHMI S", valueX, y);

  y += 15;
  doc.text("Financial Year", labelX, y);
  doc.text("2025 - 2026", valueX, y);

  y += 15;
  doc.text("Annual Income", labelX, y);
  doc.text(`Rs. ${income}`, valueX, y);

  y += 15;
  doc.text("80C Deduction", labelX, y);
  doc.text(`Rs. ${ded80C}`, valueX, y);

  y += 15;
  doc.text("80D Deduction", labelX, y);
  doc.text(`Rs. ${ded80D}`, valueX, y);

  // ===== Line =====
  y += 10;
  doc.line(20, y, 190, y);

  // ===== Total Tax =====
  y += 15;
  doc.setTextColor(220, 38, 38); // red
  doc.setFontSize(14);
  doc.text("Total Tax Payable", labelX, y);
  doc.text(`Rs. ${tax.toFixed(2)}`, valueX, y);

  // ===== Footer =====
  doc.setTextColor(100, 100, 100);
  doc.setFontSize(10);
  doc.text(
    "This is a system generated tax bill. No signature required.",
    105,
    190,
    { align: "center" }
  );

  doc.save("Tax_Bill_Report.pdf");
};

  const data = [
    { name: "Income", value: Number(income) || 0 },
    { name: "80C", value: Number(ded80C) || 0 },
    { name: "80D", value: Number(ded80D) || 0 },
    { name: "Tax", value: tax }
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-200 via-blue-200 to-sky-300">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white p-6 shadow-xl">
        <h2 className="text-2xl font-bold mb-10">Payroll</h2>
        <ul className="space-y-4 text-sm">
          <li>Dashboard</li>
          <li>Employees</li>
          <li className="bg-blue-600 px-3 py-2 rounded-lg">Tax Management</li>
          <li>Reports</li>
          <li>Settings</li>
        </ul>
      </aside>

      {/* Main */}
      <main className="flex-1 p-8">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg mb-10">
          <h1 className="text-3xl font-bold">Tax Management Dashboard</h1>
          <p className="opacity-90 mt-1">
            Income tax calculation & proof submission
          </p>
        </div>

        {/* Input Cards */}
        <div className="grid grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-100 to-blue-200 p-5 rounded-2xl shadow">
            <p className="font-semibold text-blue-800">Annual Income</p>
            <input
              value={income}
              onChange={e => setIncome(e.target.value)}
              className="mt-3 w-full p-2 rounded-lg border"
              placeholder="₹ 900000"
            />
          </div>

          <div className="bg-gradient-to-br from-green-100 to-green-200 p-5 rounded-2xl shadow">
            <p className="font-semibold text-green-800">80C Deduction</p>
            <input
              value={ded80C}
              onChange={e => setDed80C(e.target.value)}
              className="mt-3 w-full p-2 rounded-lg border"
              placeholder="₹ 150000"
            />
          </div>

          <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 p-5 rounded-2xl shadow">
            <p className="font-semibold text-yellow-800">80D (Medical)</p>
            <input
              value={ded80D}
              onChange={e => setDed80D(e.target.value)}
              className="mt-3 w-full p-2 rounded-lg border"
              placeholder="₹ 25000"
            />
          </div>

          <div className="bg-gradient-to-br from-red-200 to-red-300 p-5 rounded-2xl shadow">
            <p className="font-semibold text-red-800">Tax Payable</p>
            <h2 className="text-3xl font-bold mt-4">
             {Number(tax || 0).toFixed(2)}
            </h2>
          </div>
        </div>

        {/* Upload Proof */}
        <div className="mt-10 bg-gradient-to-r from-purple-100 to-indigo-100 p-6 rounded-2xl shadow">
          <h3 className="font-bold text-lg mb-3 text-indigo-800">
            Upload Tax Proof (PDF / Image)
          </h3>
          <input
            type="file"
            onChange={e => setProof(e.target.files[0])}
            className="bg-white p-2 rounded-lg w-full"
          />
          {proof && (
            <p className="mt-2 text-green-700 text-sm">
              ✔ Uploaded: {proof.name}
            </p>
          )}
        </div>

        <button
          onClick={calculateTax}
          className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl shadow-lg"
        >
          Calculate Tax
        </button>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6 mt-12">
          <div className="bg-white/70 backdrop-blur p-5 rounded-2xl shadow">
            <h3 className="font-semibold mb-3">Tax Breakdown</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={data} dataKey="value" outerRadius={90}>
                  {data.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/70 backdrop-blur p-5 rounded-2xl shadow">
            <h3 className="font-semibold mb-3">Comparison Chart</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <button
          onClick={downloadPDF}
          className="mt-10 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl shadow-lg"
        >
          Download Tax Report (PDF)
        </button>
      </main>
    </div>
  );
}