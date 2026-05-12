import { useState, useEffect } from 'react';
import { getSalaries } from '../api/salaryApi';

const MONTHS = [
  'january','february','march','april','may','june',
  'july','august','september','october','november','december',
];

function Reports() {
  const [salaries, setSalaries] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    getSalaries()
      .then((res) => setSalaries(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (selectedMonth) {
      setFiltered(salaries.filter((s) => s.month === selectedMonth));
    } else {
      setFiltered(salaries);
    }
  }, [selectedMonth, salaries]);

  const totalNet = filtered.reduce((sum, s) => sum + Number(s.net_salary), 0);

  const handlePrint = () => window.print();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="text-xl font-semibold text-gray-800">monthly payroll report</h2>
        <div className="flex gap-2 items-center">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">all months</option>
            {MONTHS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <button
            onClick={handlePrint}
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            print report
          </button>
        </div>
      </div>

      {/* summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'employees', value: filtered.length, color: 'bg-blue-50 text-blue-700' },
          { label: 'month', value: selectedMonth || 'all', color: 'bg-purple-50 text-purple-700' },
          { label: 'total net pay (rwf)', value: totalNet.toLocaleString(), color: 'bg-green-50 text-green-700' },
        ].map(({ label, value, color }) => (
          <div key={label} className={`rounded-xl p-4 ${color}`}>
            <p className="text-xs font-medium opacity-75">{label}</p>
            <p className="text-2xl font-bold mt-1 capitalize">{value}</p>
          </div>
        ))}
      </div>

      {/* payroll table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <p className="text-sm font-semibold text-gray-700">
            smartpark – employee payroll report
            {selectedMonth && <span className="ml-2 text-green-600 capitalize">({selectedMonth})</span>}
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                {['#', 'first name', 'last name', 'position', 'department', 'gross (rwf)', 'deduction (rwf)', 'net salary (rwf)', 'month'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((s, i) => (
                <tr key={s.salary_id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                  <td className="px-4 py-3 text-gray-800">{s.first_name}</td>
                  <td className="px-4 py-3 text-gray-800">{s.last_name}</td>
                  <td className="px-4 py-3 text-gray-600">{s.position}</td>
                  <td className="px-4 py-3 text-gray-600">{s.departement_name}</td>
                  <td className="px-4 py-3 text-gray-600">{Number(s.gross_salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-red-500">{Number(s.total_deduction).toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold text-green-700">{Number(s.net_salary).toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-600 capitalize">{s.month}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-6 py-8 text-center text-gray-400 text-xs">no records found for selected month</td></tr>
              )}
            </tbody>
            {filtered.length > 0 && (
              <tfoot className="bg-green-50">
                <tr>
                  <td colSpan={7} className="px-4 py-3 text-right text-sm font-semibold text-gray-700">total net pay:</td>
                  <td className="px-4 py-3 font-bold text-green-700">{totalNet.toLocaleString()} rwf</td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}

export default Reports;
